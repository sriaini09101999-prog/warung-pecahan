import React, { useState } from 'react';
import { BookOpen, Heart, MessageCircleHeart, Star } from 'lucide-react';
import { ASSET_PATHS, DEVELOPER_FACTS } from '../data/missions';
import { calmAudio } from '../utils/sound';

const CHEER_MESSAGES = [
  'Terima kasih bintang semangatnya! Terus berlatih pelan-pelan ya!',
  'Wah, kamu hebat sekali! Kak Aini ikut senang melihatmu belajar.',
  'Setiap langkah kecil hari ini bikin kamu makin jago berhitung!',
  'Jangan lupa istirahat dan minum air putih setelah bermain ya!',
];

export const DeveloperProfile: React.FC = () => {
  const [revealedFacts, setRevealedFacts] = useState<string[]>(['fact-1']);
  const [cheerCount, setCheerCount] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('lcw_cheer_count');
      return saved ? Number(saved) : 12;
    } catch {
      return 12;
    }
  });
  const [cheerNoteIndex, setCheerNoteIndex] = useState<number>(0);

  const toggleFact = (id: string) => {
    calmAudio.playSliceSelect(revealedFacts.length);
    setRevealedFacts((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSendCheer = () => {
    calmAudio.playCelebration();
    const nextCount = cheerCount + 1;
    setCheerCount(nextCount);
    setCheerNoteIndex((prev) => (prev + 1) % CHEER_MESSAGES.length);
    try {
      localStorage.setItem('lcw_cheer_count', String(nextCount));
    } catch {
      // Ignore storage error in restricted environments
    }
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* Main Creator Storybook Card */}
      <div className="bg-white border border-[#DCE5DC] rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-4 flex flex-col items-center text-center">
          <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-2xl overflow-hidden border border-[#DCE5DC] bg-[#E6F4EE]">
            <img
              src={ASSET_PATHS.devAvatar}
              alt="Ilustrasi Kak Aini, pengembang game edukasi anak"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <p className="mt-3 text-xs font-medium text-[#536B5E]">
            Kak Aini · Perancang Media Belajar Anak
          </p>
        </div>

        <div className="lg:col-span-8 space-y-5">
          <div>
            <p className="text-xs font-semibold text-[#0F766E]">
              Buku Sahabat Pengembang
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#1E3228] mt-1 text-balance">
              Halo Adik-Adik Hebat! Kenalan dengan Kak Aini, Yuk!
            </h1>
          </div>

          <p className="text-base text-[#476054] leading-relaxed">
            Kak Aini membuat game <strong className="text-[#1E3228]">Langkah Ceria ke Warung</strong>{' '}
            karena teringat serunya jalan kaki ke warung dekat rumah waktu masih
            duduk di bangku SD. Tujuannya sederhana: supaya belajar{' '}
            <strong className="text-[#1E3228]">bilangan bulat</strong> dan{' '}
            <strong className="text-[#1E3228]">pecahan</strong> terasa tenang,
            ramah, dan menyenangkan seperti bercerita.
          </p>

          {/* Interactive Kid-Friendly Profile Details */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="p-4 bg-[#F8FAF8] border border-[#EDF2ED] rounded-xl">
              <div className="text-xs text-[#536B5E]">Hobi Favorit</div>
              <div className="font-display text-sm font-bold text-[#1E3228] mt-1">
                Menggambar & Melipat Pesawat Kertas
              </div>
            </div>
            <div className="p-4 bg-[#F8FAF8] border border-[#EDF2ED] rounded-xl">
              <div className="text-xs text-[#536B5E]">Jajanan Warung</div>
              <div className="font-display text-sm font-bold text-[#1E3228] mt-1">
                Martabak Cokelat & Kue Bolu Pandan
              </div>
            </div>
            <div className="p-4 bg-[#F8FAF8] border border-[#EDF2ED] rounded-xl">
              <div className="text-xs text-[#536B5E]">Pesan Semangat</div>
              <div className="font-display text-sm font-bold text-[#1E3228] mt-1">
                Salah Hitung Itu Wajar, Pelan Saja!
              </div>
            </div>
          </div>

          {/* Interactive Cheer Button for Kids */}
          <div className="pt-2 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={handleSendCheer}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#0D625B] rounded-xl transition-colors whitespace-nowrap shrink-0"
            >
              <Star className="w-4 h-4 fill-current" />
              Kirim Bintang Semangat ({cheerCount})
            </button>

            <div className="flex items-center gap-2 text-sm text-[#476054]">
              <MessageCircleHeart className="w-4 h-4 text-[#D97706] shrink-0" />
              <span>“{CHEER_MESSAGES[cheerNoteIndex]}”</span>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Curiosity Cards for Kids */}
      <div className="space-y-4">
        <div>
          <h2 className="font-display text-xl font-bold text-[#1E3228]">
            Kartu Tanya-Jawab Seru buat Adik-Adik
          </h2>
          <p className="text-sm text-[#536B5E] mt-0.5">
            Ketuk kartu pertanyaan di bawah ini untuk membuka jawaban rahasia dari
            Kak Aini.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {DEVELOPER_FACTS.map((fact, idx) => {
            const isOpen = revealedFacts.includes(fact.id);
            return (
              <button
                key={fact.id}
                type="button"
                onClick={() => toggleFact(fact.id)}
                className={`text-left p-5 rounded-2xl border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] ${
                  isOpen
                    ? 'bg-[#E6F4EE]/60 border-[#9AD0B8]'
                    : 'bg-white border-[#DCE5DC] hover:border-[#9CB3A4]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs text-[#536B5E] mb-2">
                  <span>Kartu Rahasia 0{idx + 1}</span>
                  <span className="font-semibold text-[#0F766E]">
                    {isOpen ? 'Terbuka' : 'Ketuk untuk Buka'}
                  </span>
                </div>
                <h3 className="font-display text-base font-bold text-[#1E3228]">
                  {fact.question}
                </h3>

                {isOpen && (
                  <div className="mt-3 pt-3 border-t border-[#CBE4D7] space-y-1.5">
                    <p className="text-sm font-semibold text-[#0F766E]">
                      {fact.answer}
                    </p>
                    <p className="text-sm text-[#476054] leading-relaxed">
                      {fact.funDetail}
                    </p>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Teacher & Parent Companion Guide */}
      <div className="bg-white border border-[#DCE5DC] rounded-2xl p-6 flex flex-col sm:flex-row items-start gap-5">
        <div className="w-11 h-11 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0">
          <BookOpen className="w-5 h-5" />
        </div>
        <div className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#1E3228]">
            Catatan untuk Ibu/Bapak Guru & Orang Tua
          </h2>
          <p className="text-sm text-[#476054] leading-relaxed">
            Media belajar ini terinspirasi dari pendekatan ramah anak ala game
            edukasi lokal seperti <em>Disuruh Emak ke Warung</em> di Ruang
            Bermain, dan dirancang khusus untuk materi Matematika SD:
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-[#536B5E] pt-1">
            <span>• Pengenalan bilangan bulat positif & negatif</span>
            <span>• Operasi hitung pada garis bilangan</span>
            <span>• Membandingkan suhu bilangan negatif</span>
            <span>• Pecahan bagian dari keseluruhan & pecahan senilai</span>
            <span className="inline-flex items-center gap-1 text-[#0F766E]">
              <Heart className="w-3.5 h-3.5" /> Tanpa iklan & tanpa batas waktu
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
