import Navbar from "@/components/shared/Navbar";
import Banner from "@/components/home-page/Banner";
import Hero from "@/components/home-page/Hero";
import About from "@/components/home-page/About";
import Services from "@/components/home-page/Services";
import Portfolio from "@/components/home-page/Portfolio";
import Testimonials from "@/components/home-page/Testimonials";
import ContactForm from "@/components/home-page/ContactForm";
import ContactCard from "@/components/home-page/ContactCard";
import Footer from "@/components/shared/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Banner />
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <Testimonials />
      <ContactCard />
      <ContactForm />
      <Footer />
    </div>
  );
}
