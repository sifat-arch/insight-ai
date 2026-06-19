// "use client";
// import React, { useState } from "react";
// import { useRouter, usePathname } from "next/navigation";
// import { SideNav } from "./_components/SideNav";
// import DashboardNavbar from "./_components/DashboardNavbar";
// import ChatBox from "./_components/ChatBox";

// function layout({ children }: { children: React.ReactNode }) {
//   const [chatOpen, setChatOpen] = useState(false);

//   const router = useRouter();

//   const toggleSide = () => setSideOpen((o) => !o);
//   const toggleChat = () => {
//     // on small screens open dedicated chat page instead of overlay
//     if (typeof window !== "undefined" && window.innerWidth < 768) {
//       router.push("/dashboard/chat");
//     } else {
//       setChatOpen((o) => !o);
//     }
//   };

//   return (
//     <div className="min-h-screen flex bg-gray-50">

//       <div
//         className={`flex-1 transition-margin duration-300 ease-in-out `}
//       >
//         {/* <DashboardNavbar onToggleSide={toggleSide} isOpen={sideOpen} /> */}
//         {children}
//       </div>

//     </div>
//   );
// }

// export default layout;

// // {pathname !== "/dashboard/chat" && (
// //         <ChatBox open={chatOpen} onToggle={toggleChat} />
// //       )}

"use client";
import React, { useState } from "react";
import { useRouter, usePathname } from "next/navigation";

import DashboardNavbar from "./_components/DashboardNavbar";
import ChatBox from "./_components/ChatBox";

function Layout({ children }: { children: React.ReactNode }) {
  const [chatOpen, setChatOpen] = useState(false);

  const router = useRouter();
  const pathname = usePathname();

  const toggleChat = () => {
    // অন স্মল স্ক্রিন ওপেন ডেডিকেটেড চ্যাট পেজ ইনস্টেড অব ওভারলে
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      router.push("/dashboard/chat");
    } else {
      setChatOpen((o) => !o);
    }
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden bg-[#0a192f]">
      {/* ১. bg-gray-50 বাদ দিয়ে আপনার অ্যাপের গাঢ় নীল ব্যাকগ্রাউন্ড কালার (#0a192f বা আপনার নির্দিষ্ট কালার কোড) ব্যবহার করুন।
        ২. সাইডবার এর সব স্টেট এবং কম্পোনেন্ট পুরোপুরি রিমুভ করা হয়েছে।
      */}
      {/* 
      {/* নেভিগেশন বার */}
      {/* <DashboardNavbar /> */}

      {/* মেইন কন্টেন্ট এরিয়া (প্যাডিং বাদ দেওয়া হয়েছে যেন বর্ডার ইফেক্ট না আসে) */}
      <main className="flex-1 overflow-y-auto">{children}</main>

      {/* চ্যাটবক্স লজিক */}
      {pathname !== "/dashboard/chat" && (
        <ChatBox open={chatOpen} onToggle={toggleChat} />
      )}
    </div>
  );
}

export default Layout;
