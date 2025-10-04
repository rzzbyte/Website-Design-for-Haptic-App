import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { HowItWorks } from "./components/HowItWorks";
import { Testimonials } from "./components/Testimonials";
import { Footer } from "./components/Footer";
import BackgroundSpline from "./components/BackgroundSpline";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'transparent', position: 'relative', zIndex: 1 }}>
      <BackgroundSpline />
      <Header />
      <main className="flex-1">
        <Hero />
        <Features />
        <HowItWorks />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
