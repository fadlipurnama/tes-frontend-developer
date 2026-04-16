"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Home, List, Cog } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();

  // Helper function untuk menentukan style link yang sedang aktif
  const linkStyle = (path: string) => 
    `flex items-center space-x-1 py-2 px-1 transition-all border-b-2 ${
      pathname === path 
        ? "text-emerald-700 border-emerald-700 font-semibold" 
        : "text-gray-500 border-transparent hover:text-emerald-600"
    }`;

  return (
    <nav className="fixed top-0 w-full bg-white border-b border-gray-200 px-8 py-2 flex items-center justify-between shadow-sm z-50">
      {/* Sisi Kiri: Logo */}
      <div className="flex items-center">
        <Link href="/" className="cursor-pointer">
          {/* Ganti /logo.png dengan path logo aslimu di folder public */}
          <Image 
            src="/assets/logo.png" 
            alt="Logo" 
            width={30} 
            height={30} 
            className=" object-contain h-10 w-auto"
            priority
          
          />
        </Link>
      </div>

      {/* Sisi Kanan: Menu Navigasi */}
      <div className="flex items-center space-x-6 md:space-x-10">
        <Link href="/" className={linkStyle("/")}>
          <Home className="text-xl" />
          <span className="text-sm md:text-base">Beranda</span>
        </Link>

        <Link href="/patient-list" className={linkStyle("/patient-list")}>
          <List className="text-xl" />
          <span className="text-sm md:text-base">Daftar Pasien</span>
        </Link>

        <Link href="/pengaturan" className={linkStyle("/pengaturan")}>
          <Cog className="text-xl" />
          <span className="text-sm md:text-base">Pengaturan</span>
        </Link>
      </div>
    </nav>
  );
}
