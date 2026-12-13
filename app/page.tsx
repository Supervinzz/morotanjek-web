'use client';

import { Hero } from '@/components/Hero';
import { EventPreview } from '@/components/EventPreview';
import { About } from '@/components/About';
import { Testimonial } from '@/components/Testimonial';

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <EventPreview />
      <Testimonial />
    </>
  );
}
