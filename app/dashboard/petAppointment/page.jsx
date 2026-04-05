import { currentUser } from "@clerk/nextjs/server";
import { db } from '@/app/configs/db';
import { appointments } from '@/app/configs/schema';
import { desc, eq } from 'drizzle-orm';
import AppointmentClient from "./_components/AppointmentClient";

export const dynamic = 'force-dynamic';

export default async function AppointmentPage() {
  let userEmail = null;
  let initialAppointments = [];

  try {
    const user = await currentUser();
    userEmail = user?.emailAddresses?.[0]?.emailAddress;

    if (userEmail) {
      const data = await db.select().from(appointments)
        .where(eq(appointments.ownerEmail, userEmail))
        .orderBy(desc(appointments.createdAt));
        
      // Safely serialize data
      initialAppointments = data.map(apt => ({
        ...apt,
        createdAt: apt.createdAt?.toString(),
        updatedAt: apt.updatedAt?.toString(),
      }));
    }
  } catch (error) {
    console.error('Error in AppointmentPage:', error);
  }

  return (
    <AppointmentClient 
      initialAppointments={initialAppointments}
      userEmail={userEmail}
    />
  );
}
