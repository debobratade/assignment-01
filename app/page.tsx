"use client";

import Background from "@/components/Background";
import Hero from "@/components/Hero";
import Meet3dimli from "@/components/Meet3dimli";
import Navbar from "@/components/Navbar";

export default function HomePage() {
  return (
    <div className=" min-h-screen antialiased">
      <div className="fixed top-0 -z-10 h-full w-full">
        <Background />
      </div>
      <div className="container mx-auto px-10">
        <Navbar />
        <Hero />
        <div className="-mt-164 md:-mt-164">
          <Meet3dimli />
        </div>
      </div>
    </div>
  );
}
