import { Footer, FloatingActions, Header } from "./components/Chrome";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Services } from "./components/Services";
import { Work } from "./components/Work";
import { Certificates } from "./components/Awards";
import { Partners } from "./components/Partners";
import { Academy } from "./components/Academy";
import { Reviews } from "./components/Reviews";
import { Instagram } from "./components/Instagram";
import { Contact } from "./components/Contact";

export default function App() {
  return (
    <div className="grain min-h-screen bg-ivory text-ink antialiased">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Work />
        <Certificates />
        <Partners />
        <Academy />
        <Reviews />
        <Instagram />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
