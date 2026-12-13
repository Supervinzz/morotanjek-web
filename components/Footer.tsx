'use client';

import { Mail, Phone, MapPin } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 dark:bg-black text-white py-16">
      <div className="container">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center font-bold">
                M
              </div>
              <span className="font-bold text-lg">Morotanjek</span>
            </div>
            <p className="text-gray-400 text-sm">
              Portal komunitas untuk Jl. Morotanjek, RT 2 RW 13
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Menu</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/" className="hover:text-white transition-colors">Beranda</Link></li>
              <li><Link href="/acara/17-agustus" className="hover:text-white transition-colors">Acara 17 Agustus</Link></li>
              <li><a href="#" className="hover:text-white transition-colors">Galeri</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Kontak</h4>
            <div className="space-y-3 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <MapPin size={16} />
                <span>Jl. Morotanjek, Purwoasri, Singosari, Malang</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={16} />
                <span>+62 ...</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={16} />
                <span>morotanjek@desa.id</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Ikuti Kami</h4>
            <div className="space-y-2 text-sm text-gray-400">
              <p className="hover:text-white transition-colors cursor-pointer">Facebook</p>
              <p className="hover:text-white transition-colors cursor-pointer">Instagram</p>
              <p className="hover:text-white transition-colors cursor-pointer">WhatsApp</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {currentYear} Jalan Morotanjek. Semua hak cipta dilindungi. Merdeka!</p>
        </div>
      </div>
    </footer>
  );
}
