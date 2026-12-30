import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Hero from '../sections/Hero';
import FoodExperience from '../sections/FoodExperience';
import About from '../sections/About';
import Services from '../sections/Services';
import HowItWorks from '../sections/HowItWorks';
import Industries from '../sections/Industries';
import Advantages from '../sections/Advantages';
import Partnership from '../sections/Partnership';
import Contact from '../sections/Contact';
import { useLenis } from '../hooks/useLenis';

export default function Home({ preloaderDone }) {
  useLenis(true);

  const [contactTab, setContactTab] = useState('organization');
  const [preselectedService, setPreselectedService] = useState('');
  const [preselectedNote, setPreselectedNote] = useState('');

  const handleChooseJourney = (tab) => {
    setContactTab(tab);
  };

  const handleSelectService = (svcLabel) => {
    setContactTab('organization');
    setPreselectedService(svcLabel);
  };

  const handleSelectIndustry = (indTitle) => {
    setContactTab('organization');
    setPreselectedNote(indTitle);
  };

  return (
    <div className="relative min-h-screen bg-[#101211] text-[#F6F1E8]">
      <Navbar onQuoteClick={() => setContactTab('organization')} />

      <main>
        <Hero
          ready={preloaderDone}
          onPartnerCta={() => setContactTab('partner')}
        />
        <FoodExperience />
        <About />
        <Services onSelectService={handleSelectService} />
        <HowItWorks />
        <Industries onEnquireIndustry={handleSelectIndustry} />
        <Advantages />
        <Partnership onChooseJourney={handleChooseJourney} />
        <Contact
          activeTab={contactTab}
          onTabChange={setContactTab}
          preselectedService={preselectedService}
          preselectedNote={preselectedNote}
        />
      </main>

      <Footer onChooseJourney={handleChooseJourney} />
    </div>
  );
}
