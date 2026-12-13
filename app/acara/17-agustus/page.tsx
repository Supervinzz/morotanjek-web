'use client';

import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin } from 'lucide-react';

const activities = [
  {
    id: 1,
    icon: '🇮🇩',
    title: 'Upacara Bendera',
    description: 'Upacara resmi pengibaran bendera merah putih, pembacaan Pancasila, dan Lagu Kebangsaan Indonesia Raya.',
    time: '06:00 - 07:00',
  },
  {
    id: 2,
    icon: '🥊',
    title: 'Lomba Balap Karung',
    description: 'Lomba balap karung untuk anak-anak, remaja, dan dewasa. Hadiah menarik untuk pemenang di setiap kategori.',
    time: '08:00 - 10:00',
  },
  {
    id: 3,
    icon: '🍪',
    title: 'Lomba Makan Kerupuk',
    description: 'Kompetisi seru makan kerupuk yang digantung. Kategori anak-anak dan dewasa dengan hadiah menggiurkan.',
    time: '10:30 - 11:30',
  },
  {
    id: 4,
    icon: '🎭',
    title: 'Lomba Tari Tradisional',
    description: 'Ajang menampilkan tari tradisional Indonesia. Peserta dari berbagai kelompok RT/RW bergabung dalam festival budaya.',
    time: '12:00 - 13:30',
  },
  {
    id: 5,
    icon: '🚶',
    title: 'Jalan Santai Keluarga',
    description: 'Jalan santai bersama seluruh keluarga mengelilingi lingkungan RT sambil menikmati suasana kemerdekaan.',
    time: '16:00 - 17:30',
  },
  {
    id: 6,
    icon: '🌙',
    title: 'Malam Keramahan & Hiburan',
    description: 'Acara santai di malam hari dengan musik, kuis, dan doorprize. Kesempatan berbagi cerita dan memperkuat kebersamaan.',
    time: '19:00 - 22:00',
  },
];

export default function AcaraPage() {
  return (
    <div className="pt-20 pb-20">
      {/* Header */}
      <section className="bg-gradient-to-b from-primary-500/10 to-transparent py-20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              🎉 Perayaan Hari Kemerdekaan 17 Agustus
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Bergabunglah dalam perayaan kemerdekaan RI bersama seluruh warga Jl. Morotanjek
            </p>
          </motion.div>
        </div>
      </section>

      {/* Key Info */}
      <section className="py-12">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="glass p-6 rounded-xl text-center"
            >
              <Calendar size={32} className="mx-auto text-primary-500 mb-4" />
              <h3 className="font-semibold mb-2">Tanggal</h3>
              <p className="text-muted-foreground">17 Agustus 2027</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.8 }}
              viewport={{ once: true }}
              className="glass p-6 rounded-xl text-center"
            >
              <Clock size={32} className="mx-auto text-primary-500 mb-4" />
              <h3 className="font-semibold mb-2">Waktu</h3>
              <p className="text-muted-foreground">06:00 - 22:00</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              viewport={{ once: true }}
              className="glass p-6 rounded-xl text-center"
            >
              <MapPin size={32} className="mx-auto text-primary-500 mb-4" />
              <h3 className="font-semibold mb-2">Lokasi</h3>
              <p className="text-muted-foreground">Lapangan RT 2 RW 13</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Activities */}
      <section className="py-20">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-12 text-center"
          >
            Rangkaian Acara
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-6">
            {activities.map((activity, index) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.8 }}
                viewport={{ once: true }}
                className="glass p-6 rounded-xl hover:shadow-lg transition-shadow duration-300"
              >
                <div className="flex gap-4">
                  <div className="text-4xl">{activity.icon}</div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2">{activity.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      {activity.description}
                    </p>
                    <div className="flex items-center gap-2 text-sm text-primary-500 font-semibold">
                      <Clock size={16} />
                      {activity.time}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Important Info */}
      <section className="py-20 bg-muted/50 dark:bg-slate-900/50">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
              ✨ Informasi Penting
            </h2>

            <div className="glass p-8 rounded-xl space-y-4">
              <div className="flex gap-4">
                <div className="text-2xl">✓</div>
                <div>
                  <h4 className="font-semibold mb-1">Pendaftaran Peserta</h4>
                  <p className="text-muted-foreground">Pendaftaran peserta lomba dimulai pukul 07:00 di tempat acara</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="text-2xl">✓</div>
                <div>
                  <h4 className="font-semibold mb-1">Gratis & Hadiah</h4>
                  <p className="text-muted-foreground">Gratis untuk semua warga. Setiap peserta dapat hadiah hiburan</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="text-2xl">✓</div>
                <div>
                  <h4 className="font-semibold mb-1">Konsumsi Tersedia</h4>
                  <p className="text-muted-foreground">Menyediakan makanan dan minuman untuk peserta dan penonton</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="text-2xl">✓</div>
                <div>
                  <h4 className="font-semibold mb-1">Datang Lebih Awal</h4>
                  <p className="text-muted-foreground">Mohon datang 15 menit lebih awal untuk upacara bendera</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="text-2xl">✓</div>
                <div>
                  <h4 className="font-semibold mb-1">Ajak Keluarga</h4>
                  <p className="text-muted-foreground">Ajak keluarga dan tetangga untuk merayakan kemerdekaan bersama</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center"
          >
            <h2 className="text-3xl font-bold mb-8">Hubungi Panitia</h2>
            
            <div className="glass p-8 rounded-xl space-y-4">
              <div>
                <p className="text-muted-foreground mb-2">Ketua Panitia</p>
                <p className="font-semibold text-lg">Ketua RT / Ketua Karang Taruna</p>
              </div>
              
              <div className="border-t border-border pt-4">
                <p className="text-muted-foreground mb-2">No. HP</p>
                <p className="font-semibold text-lg">[Nomor Kontak]</p>
              </div>
              
              <div className="border-t border-border pt-4">
                <p className="text-muted-foreground mb-2">Email</p>
                <p className="font-semibold text-lg">morotanjek@desa.id</p>
              </div>
            </div>

            <p className="mt-8 text-xl font-bold text-primary-500">
              Ayo bergabung dan rayakan kemerdekaan bersama! 🇮🇩
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
