import { Contact } from "./components/contact/contact.component";
import { Footer } from "./components/footer/footer.component";
import { Hero } from "./components/hero/hero.component";
import { NavBar } from "./components/navbar/navbar.component";
import { Portfolio } from "./components/portfolio/portfolio.component";
import { Process } from "./components/process/process.component";
import { Services } from "./components/services/services.component";
import { Testimonial } from "./components/testimonial/testimonial.component";

export default function Home() {
  return (
    <>
      <NavBar />
      <main className="pt-16">
        <Hero />
        <Services />
        <Process />
        <Portfolio />
        <Testimonial />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

