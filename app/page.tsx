import Hero from '@/components/Hero';
import SaveTheDate from '@/components/SaveTheDate';
import OurStory from '@/components/OurStory';
import Gallery from '@/components/Gallery';
import Schedule from '@/components/Schedule';
import Venue from '@/components/Venue';
import RSVP from '@/components/RSVP';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <SaveTheDate />
      <OurStory />
      <Gallery />
      <Schedule />
      <Venue />
      <RSVP />
      <Footer />
    </main>
  );
}
