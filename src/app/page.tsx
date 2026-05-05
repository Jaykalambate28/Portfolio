import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import About from "@/components/About";
import Projects from "@/components/Projects";

export default function Home() {
  return (
    <main className="bg-black min-h-screen">
      {/* 500vh container for sequence and parallax */}
      <ScrollyCanvas>
        <Overlay />
      </ScrollyCanvas>
      
      {/* Scrollable content below */}
      <About />
      <Projects />
    </main>
  );
}
