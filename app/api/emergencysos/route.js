import { NextResponse } from 'next/server';
import { db } from '@/app/configs/db';
import { emergencySos, users } from '@/app/configs/schema';
import { desc, eq } from 'drizzle-orm';
import { sendEmail, getEmergencyNotificationTemplate } from '@/app/lib/send-email';

// GET - Fetch SOS history
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const userEmail = searchParams.get('userEmail');
    
    let query = db.select().from(emergencySos);
    
    // If userEmail is provided, filter by it (for user history)
    // Otherwise, return all (for doctor dashboard)
    if (userEmail) {
      query = query.where(eq(emergencySos.userEmail, userEmail));
    }
    
    query = query.orderBy(desc(emergencySos.createdAt));
    
    const sosHistory = await query;
    
    return NextResponse.json({ success: true, data: sosHistory });
  } catch (error) {
    console.error('❌ Error fetching SOS history:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch SOS history' },
      { status: 500 }
    );
  }
}

// POST - Create a new SOS alert
export async function POST(request) {
  try {
    const formData = await request.formData();
    const userEmail = formData.get('email');
    const userName = formData.get('name');
    const description = formData.get('message');
    const imageFile = formData.get('file');
    const latitude = formData.get('latitude');
    const longitude = formData.get('longitude');
    const address = formData.get('address');

    if (!userEmail || !userName || !description) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    let imageUrl = null;
    let attachments = [];

    // 1. Handle File processing and Cloudinary Upload
    if (imageFile && typeof imageFile === 'object' && imageFile.name) {
      try {
        const arrayBuffer = await imageFile.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        const base64Image = `data:${imageFile.type || 'image/jpeg'};base64,${buffer.toString('base64')}`;

        // Always add to email attachments
        attachments.push({
          filename: imageFile.name || 'emergency_image.jpg',
          content: buffer
        });

        const cloudName = "dgkinq01v";
        const uploadPreset = "next_upload";
        
        const cldFormData = new FormData();
        cldFormData.append("file", base64Image);
        cldFormData.append("upload_preset", uploadPreset);
        cldFormData.append("folder", "emergency_sos");

        const cldResponse = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
          method: "POST",
          body: cldFormData,
        });

        const cldData = await cldResponse.json();
        if (cldData.secure_url) {
          imageUrl = cldData.secure_url;

        }
      } catch (uploadError) {
        console.error('⚠️ Cloudinary upload failed:', uploadError);
      }
    }

    // 2. Save to Database
    const newSos = await db.insert(emergencySos).values({
      userEmail,
      userName,
      description,
      imageUrl,
      latitude,
      longitude,
      address,
      status: 'pending'
    }).returning();



    // 3. Send Email Notification to Doctor 1
    try {
      const emailHtml = getEmergencyNotificationTemplate({
        userName,
        userEmail,
        description,
        imageUrl,
        latitude,
        longitude,
        address
      });

      await sendEmail({
        to: process.env.NEXT_PUBLIC_SERVICE_EMAIL_DOC1,
        subject: `🚨 EMERGENCY: ${userName} - ${userEmail}`,
        html: emailHtml,
        doctorEmail: 'shrileela@happytails.com', // Use Doc1 transporter
        attachments
      });

    } catch (emailError) {
      console.error('⚠️ Failed to send emergency email:', emailError);
    }

    return NextResponse.json({ 
      success: true, 
      data: newSos[0],
      message: 'Emergency sent successfully!' 
    });

  } catch (error) {
    console.error('❌ Error handling SOS:', error);
    return NextResponse.json(
      { success: false, error: `Failed to process SOS: ${error.message}` },
      { status: 500 }
    );
  }
}

// PATCH - Update SOS status (Resolve)
export async function PATCH(request) {
  try {
    const { id, status } = await request.json();

    if (!id || !status) {
      return NextResponse.json(
        { success: false, error: 'Missing SOS ID or status' },
        { status: 400 }
      );
    }

    const updatedSos = await db.update(emergencySos)
      .set({ status })
      .where(eq(emergencySos.id, id))
      .returning();

    if (updatedSos.length === 0) {
      return NextResponse.json(
        { success: false, error: 'SOS record not found' },
        { status: 404 }
      );
    }

    // Grant 50 points if emergency is resolved/completed
    if (status === 'completed' || status === 'resolved') {
      try {
        const email = updatedSos[0].userEmail;
        let existingUser = await db.select().from(users).where(eq(users.email, email));
        if (existingUser.length === 0) {
          await db.insert(users).values({ id: email, email, name: updatedSos[0].userName, points: 60 });
        } else {
          await db.update(users).set({ points: existingUser[0].points + 50 }).where(eq(users.email, email));
        }
      } catch (pointsErr) {
        console.warn('⚠️ Failed to add points for emergency:', pointsErr);
      }
    }

    return NextResponse.json({ 
      success: true, 
      data: updatedSos[0],
      message: `Emergency SOS marked as ${status}!`
    });
  } catch (error) {
    console.error('❌ Error updating SOS status:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to update SOS status' },
      { status: 500 }
    );
  }
}
