import Navbar from "../components/Navbar.jsx";
import Hero from "../components/Hero.jsx";
import LoansSection from "../components/LoansSection.jsx";
import AccountsSection from "../components/AccountsSection.jsx";
import DigitalSection from "../components/DigitalSection.jsx";
import Footer from "../components/Footer.jsx";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <LoansSection />
      <AccountsSection />
      <DigitalSection />
      <Footer />
    </>
  );
}