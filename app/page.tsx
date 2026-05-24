"use client";

import { useRef } from "react";
import { Hero } from "@/components/sections/Hero";
import { Features } from "@/components/sections/Features";
import { Rooms } from "@/components/sections/Rooms";
import { Booking, type BookingHandle } from "@/components/sections/Booking";
import { MapContact } from "@/components/sections/MapContact";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  const bookingRef = useRef<BookingHandle>(null);

  return (
    <main className="relative">
      <Hero />
      <Features />
      <Rooms onBook={(id) => bookingRef.current?.setRoom(id)} />
      <Booking ref={bookingRef} />
      <MapContact />
      <Footer />
    </main>
  );
}
