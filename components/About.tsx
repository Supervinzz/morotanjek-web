'use client';

import { motion } from 'framer-motion';
import { Users, MapPin, Leaf } from 'lucide-react';

const stats = [
  { icon: Users, label: 'Warga Aktif', value: '500+' },
  { icon: MapPin, label: 'Luas Wilayah', value: '15 Ha' },
  { icon: Leaf, label: 'Lahan Pertanian', value: '80%' },
];

export function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-muted/50 dark:bg-slate-900/50">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Tentang Morotanjek</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Morotanjek adalah dusun yang dinamis dengan masyarakat yang solid dan gotong royong yang kuat
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="flex justify-center mb-4">
                  <div className="p-4 rounded-lg bg-primary-500/10 dark:bg-primary-500/5">
                    <Icon size={32} className="text-primary-500" />
                  </div>
                </div>
                <h3 className="text-3xl font-bold mb-2">{stat.value}</h3>
                <p className="text-muted-foreground">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="glass p-8 md:p-12 rounded-2xl"
        >
          <h3 className="text-2xl font-bold mb-6">Visi & Misi</h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-xl font-semibold text-primary-500 mb-3">Visi</h4>
              <p className="text-muted-foreground">
                Morotanjek yang sejahtera, aman, dan berbudaya dengan masyarakat yang saling peduli dan gotong royong kuat
              </p>
            </div>
            
            <div>
              <h4 className="text-xl font-semibold text-primary-500 mb-3">Misi</h4>
              <ul className="text-muted-foreground space-y-2">
                <li>• Membangun kebersamaan dan solidaritas warga</li>
                <li>• Menjaga keamanan dan kebersihan lingkungan</li>
                <li>• Mendukung pembangunan desa berkelanjutan</li>
                <li>• Melestarikan budaya dan tradisi lokal</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
