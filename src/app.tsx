import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Features } from "@/components/features";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { ModelMarquee } from "@/components/model-marquee";
import { Navbar } from "@/components/navbar";
import { ScrollProgress } from "@/components/scroll-progress";
import { Splash } from "@/components/splash";
import { Story } from "@/components/story";

const App = () => {
  return (
    <div className="relative min-h-screen w-screen overflow-x-hidden">
      <Splash />
      <ScrollProgress />
      <Navbar />

      <main>
        <Hero />
        <ModelMarquee />
        <Features />
        <About />
        <Story />
        <Contact />
      </main>

      <Footer />
    </div>
  );
};
export default App;
