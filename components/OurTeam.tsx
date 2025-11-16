import React from "react";
import { ChevronLeft, ChevronRight, Phone, Mail, MessageCircle } from "lucide-react";

const members = [
  { id: 1, img: "/images/guy.png", name: "Name Here", position: "POSITION HERE" },
  { id: 2, img: "/images/guy.png", name: "Name Here", position: "POSITION HERE" },
  { id: 3, img: "/images/guy.png", name: "Name Here", position: "POSITION HERE" },
];

export default function OurTeam() {
  return (
    <section className="py-16 bg-[#F3F3F3]">
      <div className="text-center max-w-2xl mx-auto px-4">
        <h2 className="text-3xl font-semibold text-[#623B2A]">Our Team</h2>
        <p className="text-gray-600 mt-3 text-sm">
          Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
          Lorem Ipsum has been the industry's standard dummy text ever since the 1500s
        </p>
      </div>
      <div className="relative flex items-center justify-center mt-12 px-6">
        <button className="text-black cursor-pointer">
          <ChevronLeft size={22} />
        </button>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {members.map((m) => (
            <div key={m.id} className="text-center">
              <div className="w-full h-64 bg-[#5B3424] rounded overflow-hidden">
                <img
                  src={m.img}
                  alt={m.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg text-[#4B2615] font-semibold mt-4">{m.name}</h3>
              <p className="text-xs text-gray-500 tracking-wider mt-1">{m.position}</p>
              <div className="flex justify-center gap-4 mt-3 text-gray-700">
                <Phone size={16} />
                <MessageCircle size={16} />
                <Mail size={16} />
              </div>
            </div>
          ))}
        </div>
        <button className="text-black cursor-pointer">
          <ChevronRight size={22} />
        </button>
      </div>
    </section>
  );
}
