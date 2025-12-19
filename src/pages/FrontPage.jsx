import { useState } from "react";
import Crystals from "../components/Crystals";

export default function FrontPage() {
  const [glowColor, setGlowColor] = useState("#4f6fa6");

  return (
<div className="relative min-h-screen bg-black text-white flex items-center justify-center">
  <Crystals glowColor={glowColor} />

    <nav className="relative z-10 p-12 max-w-xl">
        <div className="space-y-1.5">
        <p className="text-4xl font-bold leading-none">Mariyan Lambov</p>
        <p className="text-lg text-gray-400 -mt-4">Full-stack web developer</p>
        </div>
        <p className="text-gray-500"> Currently building a backend split into Spring Boot microservices, exploring Kafka for event-driven features</p>


        <div className="pt-4 flex flex-col gap-2">
          <a href="/resume.pdf"
            onMouseEnter={() => setGlowColor("#5fd39c")}
            className="inline-block"> Resume </a>

          <a href="https://github.com/Mariyan2"
            onMouseEnter={() => setGlowColor("#ef4444")}
            className="inline-block"> GitHub </a>

          <a href="mailto:mariyan.p.lambov@gmail.com"
            onMouseEnter={() => setGlowColor("#b266ff")}
            className="inline-block"> mariyan.p.lambov@gmail.com </a>

          <a href="https://www.linkedin.com/in/mariyan-lambov-b1374b27b/"
            onMouseEnter={() => setGlowColor("#2be7ff")}
            className="inline-block" > LinkedIn </a>
        </div>
      </nav>
    </div>
  );
}