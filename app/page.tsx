import About from "./Components/About";
import Hero from "./Components/Hero";

export default function Home() {
  return (
    <main className="relative min-h-screen w-screen overflow-x-hidden">
      <Hero />
      <About />
      {/* <section className="h-screen bg-blue-200"/> */}
    </main>
  );
}
