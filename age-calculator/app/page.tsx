import Banner from "@/components/Banner/banner";
import Calculator from "@/components/Calculator/calculator";
import Faqs from "@/components/FAQs/faqs";
import Footer from "@/components/Footer/footer";
import Header from "@/components/Navbar/navbar";
import NDA from "@/components/NDA/nda";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <Header />
      <Banner />
      <Calculator/>
      <NDA />
      <Faqs/>
      <Footer />
    </div>
  );
}
