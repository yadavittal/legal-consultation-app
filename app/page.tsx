"use client"
import Footer from "@/components/Footer";
import HeroSection from "@/components/Hero";
import LegalConsultation from "@/components/LegalConsultation";
import Nav from "@/components/Nav";
import OurTeam from "@/components/OurTeam";
import Testimonials from "@/components/Testimonials";
import { myContext } from "@/context/mycontext";
import { useState } from "react";

export default function Home() {
  const [data, setDate] = useState([])

  return (
    <div className="">
        <myContext.Provider value={[data, setDate]}>
         <Nav/>
         <HeroSection/>
         <OurTeam/>
         <Testimonials/>
         <LegalConsultation/>
         <Footer/>
        </myContext.Provider>
    </div>
  );
}
