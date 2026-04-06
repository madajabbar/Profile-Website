import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Problem from '@/components/Problem';
import Solution from '@/components/Solution';
import HowItWorks from '@/components/HowItWorks';
import Impact from '@/components/Impact';
import SocialProof from '@/components/SocialProof';
import Portfolio from '@/components/Portfolio';
import About from '@/components/About';
import TechStack from '@/components/TechStack';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Madajabbar Palapa Hakim",
    "jobTitle": "Automation Consultant & RPA Freelancer",
    "url": "https://madajabbar.com",
    "sameAs": [
      "https://linkedin.com/in/madajabbs"
    ],
    "knowsAbout": [
      "Robotic Process Automation",
      "UiPath",
      "Automation Anywhere",
      "Python Automation",
      "Business Process Optimization"
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main>
      <Navbar />
      <Hero />
      <Problem />
      <Solution />
      <HowItWorks />
      <Impact />
      <SocialProof />
      <Portfolio />
      <About />
      <TechStack />
      <CTA />
      <Footer />
    </main>
    </>
  );
}
