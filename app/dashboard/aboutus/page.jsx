'use client';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaPaw, FaStethoscope, FaUserMd, FaHeart } from 'react-icons/fa';
import { LuPawPrint } from "react-icons/lu";
function AboutUs() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-2 sm:py-12 relative">
      {/* Page Title */}
      <div className="text-center mb-10 mt-6 sm:mt-0">
        <div className="flex justify-center mb-4">
          <Image 
            src={'/logo2.png'} 
            alt='logo' 
            width={300} 
            height={300} 
            className='w-48 sm:w-60 md:w-72 h-auto'
          />
        </div>
        <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto px-2">
          Your trusted partner for comprehensive pet health advice and support
        </p>
      </div>

      {/* Mission Section */}
      <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-md p-6 sm:p-8 md:p-10 mb-12">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="md:w-1/2">
            <h2 className="text-2xl md:text-3xl font-bold text-[#1b3a34] mb-4">Our Mission</h2>
            <p className="text-gray-700 mb-4">
              At HappyTails, our mission is to make expert veterinary advice accessible to all pet owners, 
              regardless of location or time of day. We believe that every pet deserves the best care possible, 
              and every pet owner deserves peace of mind.
            </p>
            <p className="text-gray-700">
              Through our AI-powered platform, we're bridging the gap between veterinary expertise and everyday 
              pet care, providing reliable information and guidance when you need it most.
            </p>
          </div>
          <div className="md:w-1/2 relative h-64 w-full sm:h-72 md:h-96 rounded-xl overflow-hidden">
            <Image 
              src="/pet.jpg" 
              alt="Happy pets" 
              fill 
              className="object-cover rounded-xl" 
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-md p-6 text-center hover:shadow-lg transition-shadow">
          <div className="text-4xl text-[#1b3a34] mb-4 flex justify-center">
            <FaPaw />
          </div>
          <h3 className="text-xl font-semibold mb-2 text-[#1b3a34]">Compassion</h3>
          <p className="text-gray-600">
            We care deeply about the well-being of all animals and strive to provide support with empathy and understanding.
          </p>
        </div>
        
        <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-md p-6 text-center hover:shadow-lg transition-shadow">
          <div className="text-4xl text-[#1b3a34] mb-4 flex justify-center">
            <FaStethoscope />
          </div>
          <h3 className="text-xl font-semibold mb-2 text-[#1b3a34]">Expertise</h3>
          <p className="text-gray-600">
            Our platform is built on veterinary knowledge, ensuring you receive accurate and reliable pet health information.
          </p>
        </div>
        
        <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-md p-6 text-center hover:shadow-lg transition-shadow">
          <div className="text-4xl text-[#1b3a34] mb-4 flex justify-center">
            <FaUserMd />
          </div>
          <h3 className="text-xl font-semibold mb-2 text-[#1b3a34]">Accessibility</h3>
          <p className="text-gray-600">
            We believe quality pet healthcare advice should be available to everyone, anytime, anywhere.
          </p>
        </div>
        
        <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-md p-6 text-center hover:shadow-lg transition-shadow">
          <div className="text-4xl text-[#1b3a34] mb-4 flex justify-center">
            <FaHeart />
          </div>
          <h3 className="text-xl font-semibold mb-2 text-[#1b3a34]">Innovation</h3>
          <p className="text-gray-600">
            We continuously improve our AI technology to provide the most helpful and accurate pet health guidance.
          </p>
        </div>
      </div>

      {/* Team Section */}
     

      {/* Story Section */}
      <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-md p-6 sm:p-8 md:p-10"
       style={{
        backgroundImage: 'url("/pets3.png")',
        backgroundSize: "30% auto",
        backgroundPosition: "right 100%",
        backgroundRepeat: "no-repeat",
         backgroundAttachment: "scroll",
      }}
      >
        <h2 className="text-2xl md:text-3xl font-bold text-[#1b3a34] mb-6 text-center">Our Story</h2>
        
        <div className="max-w-3xl mx-auto">
          <p className="text-gray-700 mb-4">
            HappyTails was founded in 2023 by Omkar M. VeershaivWangi, a passionate pet owner who experienced firsthand the challenges 
            of accessing veterinary advice during off-hours when his beloved dog became ill late one night.
          </p>
          
          <p className="text-gray-700 mb-4">
            Recognizing the need for reliable, accessible pet health information, Omkar assembled a team of veterinarians, 
            AI specialists, and pet lovers to create a platform that could provide trustworthy guidance to pet owners 
            around the clock.
          </p>
          
          <p className="text-gray-700">
            Today, HappyTails serves thousands of pet owners worldwide, offering peace of mind and expert advice whenever 
            and wherever it's needed. While we continue to grow and evolve, our core mission remains the same: to improve 
            the lives of pets and their owners through accessible, reliable healthcare information.
          </p>
        </div>
      </div>

      {/* Fixed Chatbot Button */}
      <Link href="/dashboard/chatbot">
        <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 md:bottom-8 md:right-8 z-50">
          <button className="bg-[#1b3a34] hover:hover:
                           text-[#fcf8ef] font-bold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 
                           transform hover:scale-105 active:scale-95
                           w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16
                           flex items-center justify-center group">
            <LuPawPrint className="text-lg sm:text-xl md:text-2xl group-hover:animate-pulse" />
            
            {/* Tooltip */}
            <div className="absolute bottom-full right-0 mb-2 px-3 py-1 bg-gray-800 text-[#fcf8ef] text-xs sm:text-sm 
                          rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 
                          whitespace-nowrap pointer-events-none">
              Chat with VetBot
              <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 
                            border-transparent border-t-gray-800"></div>
            </div>
          </button>
        </div>
      </Link>
    </div>
  );
}

export default AboutUs;
