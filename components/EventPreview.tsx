'use client';

import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin } from 'lucide-react';
import Link from 'next/link';

const events = [
  {
    id: 1,
    title: 'Acara 17 Agustus 2027',
    date: '17 Agustus 2027',
    time: 'Pukul 06:00 - 22:00',
    location: 'Lapangan RT 2 RW 13',
    description: 'Perayaan kemerdekaan RI dengan berbagai lomba seru dan kegiatan kebersamaan',
    image: '🎉',
  },
];

export function EventPreview() {
  return (
    <section className="py-20 md:py-32">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Acara & Kegiatan</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ikuti rangkaian acara dan kegiatan komunitas yang kami selenggarakan sepanjang tahun
          </p>
        </motion.div>

        <div className="grid gap-8">
          {events.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              viewport={{ once: true }}
              className="group border border-border rounded-xl overflow-hidden hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex flex-col md:flex-row">
                <div className="md:w-1/4 bg-gradient-to-br from-primary-500/10 to-accent-500/10 p-8 flex items-center justify-center">
                  <span className="text-6xl">{event.image}</span>
                </div>
                
                <div className="md:w-3/4 p-8 flex flex-col justify-between">
                  <div>
                    <h3 className="text-2xl font-bold mb-4 group-hover:text-primary-500 transition-colors">
                      {event.title}
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      {event.description}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-6 mb-6">
                    <div className="flex items-center gap-3 text-sm">
                      <Calendar size={18} className="text-primary-500" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Clock size={18} className="text-primary-500" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <MapPin size={18} className="text-primary-500" />
                      <span>{event.location}</span>
                    </div>
                  </div>

                  <Link href={`/acara/17-agustus`} className="btn-primary w-fit">
                    Lihat Detail
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
