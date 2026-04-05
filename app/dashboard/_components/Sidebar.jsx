"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { AiOutlineAlert, AiOutlineHome } from "react-icons/ai";
import { LuCat } from "react-icons/lu";
import { RiContactsLine } from "react-icons/ri";
import { MdOutlineEmergencyShare } from "react-icons/md";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { UserButton, useUser } from "@clerk/nextjs";
import { IoPawOutline } from "react-icons/io5";
import { MdOutlineShoppingCart } from "react-icons/md";
import { LuDog } from "react-icons/lu";
import { FaUserDoctor } from "react-icons/fa6";
import { FaCoins, FaHandHoldingHeart } from "react-icons/fa";
function Sidebar({ closeMenu }) {
  const { user } = useUser();
  const [userPoints, setUserPoints] = useState(10);

  useEffect(() => {
    if (user?.primaryEmailAddress?.emailAddress) {
      const fetchPoints = async () => {
        try {
          const res = await fetch(`/api/users/points?email=${encodeURIComponent(user.primaryEmailAddress.emailAddress)}&name=${encodeURIComponent(user.fullName || 'Pet Parent')}`);
          const data = await res.json();
          if (data.success && data.data) {
            setUserPoints(data.data.points);
          }
        } catch (error) {
          console.error("Error fetching points:", error);
        }
      };
      fetchPoints();
    }
  }, [user]);

  const menu = [
    {
      id: 1,
      name: "Home",
      icon: <AiOutlineHome />,
      path: "/dashboard/aboutus",
    },
    {
      id: 2,
      name: "Paw Bot",
      icon:<LuDog />,
      path: "/dashboard/chatbot",
    },
    {
      id: 3,
      name: "Pet Profile",
      icon: <IoPawOutline />,
      path: "/dashboard/profile",
    },
    {
      id: 4,
      name: "Take Appointment",
      icon: <FaUserDoctor />,
      path: "/dashboard/petAppointment",
    },
   
   
    {
      id: 6,
      name: "Contact Us",
      icon: <RiContactsLine />,
      path: "/dashboard/contactus",
    },
   
  ];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [images] = useState([
    '/pup.png','/cat5.png','/blackdog.png', '/parrot1.png','/rab.png', '/mac.png', '/kitty.png', 
    '/enter.png',  '/cow.png','/goat.png','/hair.png','/ham.png','/horse.png','/buf.png'
  ]);
  const [shuffledImages, setShuffledImages] = useState([]);

  useEffect(() => {
    const shuffled = [...images].sort(() => Math.random() - 0.1);
    setShuffledImages(shuffled);
    
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % shuffled.length);
    }, 10000);
    return () => clearInterval(interval);
  }, [images]);

  const path = usePathname();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return <div className="fixed h-full w-72 md:w-72 p-4 bg-white z-40 shadow-xl" />;
  }

  return (
    <div className="fixed top-0 left-0 h-full w-72 md:w-72 p-4 shadow-xl border-1 flex flex-col justify-between overflow-hidden bg-white z-40 transform transition-transform">
      <div className="flex flex-col">
        <Link href={'/dashboard/aboutus'}>
          <div className="flex items-center gap-1 justify-center sm:justify-start">
            <Image src={"/logo1.png"} alt="logo" width={200} height={200} className="w-56 sm:w-56 md:w-60" />
          </div>
        </Link>

        <hr className="bg-black shadow-2xl mt-1 " />
        <ul className="mt-2 space-y-0.5">
          {menu.map((item, index) => (
            <Link href={item.path} key={item.id} onClick={() => closeMenu && closeMenu()}>
              <div
                className={`flex items-center gap-2 px-3 py-1.5 mt-0.5 cursor-pointer rounded-lg transition-all ${item.path == path ? "bg-[#1b3a34] text-[#fcf8ef]" : "text-gray-500 hover:bg-[#1b3a34] hover:text-[#fcf8ef]"}`}
              >
                <div className="text-xl">{item.icon}</div>
                <h2 className="font-semibold text-sm">{item.name}</h2>
              </div>
            </Link>
          ))}
        </ul>
        <Link href={"/dashboard/emergencysos"} onClick={() => closeMenu && closeMenu()}>
          <div
            className={`flex items-center gap-2 text-red-500 px-3 py-1.5 mt-0.5
            cursor-pointer hover:bg-red-50 rounded-lg hover:text-red-700
            ${path == "/dashboard/emergencysos" && "bg-red-100 text-red-700"}
            transition-all`}
          >
            <h2 className="text-lg"><AiOutlineAlert /></h2>
            <h2 className="font-bold text-sm">Emergency</h2>
          </div>
        </Link>
        
        {/* Professional Slideshow - Adjusted height to fit screen */}
        <div className="relative h-[280px]  rounded-2xl overflow-hidden ">
          {shuffledImages.length > 0 ? shuffledImages.map((img, index) => (
            <Image 
              key={img}
              src={img} 
              alt="pet" 
              fill 
              className={`object-cover transition-opacity duration-1000 ease-in-out ${index === currentImageIndex ? 'opacity-100' : 'opacity-0'}`}
            />
          )) : (
            <div className="w-full h-full bg-gray-100 animate-pulse" />
          )}
        </div>
      </div>
      <div className="flex flex-col gap-3 mt-auto">
        {/* Kind Soulness Widget - Top */}
        <div className="flex items-center justify-between p-3 rounded-xl border border-pink-100 bg-pink-50/20 shadow-sm transition-all hover:shadow-md h-[56px] w-full">
          <div className="flex items-center gap-2">
            <FaHandHoldingHeart className="text-pink-500 text-xl shrink-0" />
            <div className="flex flex-col">
              <h2 className="font-bold bg-gradient-to-r bg-clip-text text-transparent from-pink-500 via-purple-500 to-indigo-500 animate-text text-[13px] uppercase tracking-widest leading-none mb-0.5">Kind Soul</h2>
             
            </div>
          </div>
          <span className="flex justify-center items-center gap-1 font-bold bg-gradient-to-r bg-clip-text text-transparent from-indigo-500 via-purple-500 to-indigo-500 animate-text text-[13px]">{userPoints}<FaCoins className="text-yellow-600 text-sm " /></span>
        </div>

        {/* User Account Button - Perfectly Matched to Kind Soul Style */}
        <div className="w-full  flex items-center justify-center p-2 rounded-xl bg-gray-50 border border-gray-100">
          <div className="flex items-center  w-full ml-5">
              <Image src={"/logo.png"} alt="logo" width={200} height={200} className="w-13 sm:w-13 md:w-13" />
          
            <UserButton 
              showName={true}
              appearance={{
                elements: {
                  userButtonTrigger: 'w-full flex items-center justify-start gap-3',
                  userButtonBox: 'flex flex-row items-center justify-start w-full gap-3',
                  userButtonOuterIdentifier: 'font-bold text-[#1b3a34] text-sm',
                }
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
