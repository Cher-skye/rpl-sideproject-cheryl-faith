import Sec1 from "@/components/pages/home/sec1/Sec1";
import Sec2 from "@/components/pages/home/sec2/Sec2";
import Sec3 from "@/components/pages/home/sec3/Sec3";
import Footer from "@/components/pages/home/footer/Footer";
import Navbar from "@/components/pages/home/navbar/Navbar";

export default function Home() {
  return (
    <main className='main-content page-template'>
      <Navbar/>
      <Sec1/>
      <Sec2/>
      <Sec3/>
      <Footer/>
    </main>
  )
}