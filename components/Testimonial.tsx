'use client';

import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Ibu Siti',
    role: 'Ketua PKK',
    quote: 'Gotong royong dan kebersamaan adalah inti dari Morotanjek. Semua warga saling mendukung satu sama lain.',
    avatar: '👩',
  },
  {
    name: 'Pak Heru',
    role: 'Ketua RT',
    quote: 'Lingkungan kami terus berkembang dengan partisipasi aktif seluruh masyarakat. Merdeka!',
    avatar: '👨',
  },
  {
    name: 'Rismawati',
    role: 'Karang Taruna',
    quote: 'Sebagai generasi muda, kami bangga menjadi bagian dari komunitas yang solid dan progresif.',
    avatar: '👩',
  },
];

export function Testimonial() {
  return (
    <section className="py-20 md:py-32 bg-muted/50 dark:bg-slate-900/50">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Suara Masyarakat</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Dengarkan cerita dari masyarakat Morotanjek tentang kehidupan komunitas mereka
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              viewport={{ once: true }}
              className="glass p-8 rounded-xl"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} className="fill-accent-500 text-accent-500" />
                ))}
              </div>

              <p className="text-muted-foreground mb-6 italic">
                "{testimonial.quote}"
              </p>

              <div className="flex items-center gap-4">
                <div className="text-3xl">{testimonial.avatar}</div>
                <div>
                  <h4 className="font-semibold">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
