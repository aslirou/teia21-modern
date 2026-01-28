import { Header, Footer } from '@/components/layout';
import {
  Hero,
  About,
  Programs,
  Impact,
  Team,
  Contact,
  CTA,
  Newsletter,
} from '@/components/sections';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Programs />
        <Impact />
        <CTA />
        <Team />
        <Contact />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
