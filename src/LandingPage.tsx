import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Apple, 
  Carrot, 
  Milk, 
  Utensils, 
  Heart, 
  BookOpen, 
  Smile, 
  ShieldCheck, 
  Menu, 
  X, 
  Fish,
  Wheat,
  PlayCircle,
  ChevronDown
} from 'lucide-react';
import { Link } from 'react-router-dom';

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-orange-100 last:border-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex justify-between items-center text-left focus:outline-none"
      >
        <h4 className="text-lg font-bold text-slate-800 pr-4">{question}</h4>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} className="text-orange-500 flex-shrink-0">
          <ChevronDown size={24} />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="text-slate-600 pb-6 leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-orange-100 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2">
              <div className="bg-orange-500 p-2 rounded-xl text-white">
                <Utensils size={24} />
              </div>
              <span className="font-bold text-2xl tracking-tight text-orange-600">MBG<span className="text-slate-800">SD</span></span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#beranda" className="text-slate-600 hover:text-orange-600 font-medium transition-colors">Beranda</a>
              <a href="#tujuan" className="text-slate-600 hover:text-orange-600 font-medium transition-colors">Tujuan</a>
              <a href="#menu" className="text-slate-600 hover:text-orange-600 font-medium transition-colors">Standar Menu</a>
              <a href="#faq" className="text-slate-600 hover:text-orange-600 font-medium transition-colors">FAQ</a>
              <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2.5 rounded-full font-medium transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
                Dukung Program
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-slate-600 hover:text-orange-600"
              >
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden bg-white border-b border-orange-100 overflow-hidden"
            >
              <div className="px-4 pt-2 pb-6 space-y-2 flex flex-col">
                <a href="#beranda" onClick={() => setIsMenuOpen(false)} className="px-4 py-3 text-slate-600 font-medium hover:bg-orange-50 rounded-lg">Beranda</a>
                <a href="#tujuan" onClick={() => setIsMenuOpen(false)} className="px-4 py-3 text-slate-600 font-medium hover:bg-orange-50 rounded-lg">Tujuan</a>
                <a href="#menu" onClick={() => setIsMenuOpen(false)} className="px-4 py-3 text-slate-600 font-medium hover:bg-orange-50 rounded-lg">Standar Menu</a>
                <a href="#faq" onClick={() => setIsMenuOpen(false)} className="px-4 py-3 text-slate-600 font-medium hover:bg-orange-50 rounded-lg">FAQ</a>
                <button className="mx-4 mt-4 bg-orange-500 text-white px-6 py-3 rounded-full font-medium shadow-md">
                  Dukung Program
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="beranda" className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-orange-50 -z-10 [clip-path:polygon(0_0,100%_0,100%_85%,0_100%)]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="max-w-2xl"
            >
              <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 text-orange-700 font-medium text-sm mb-6">
                <ShieldCheck size={16} />
                <span>Program Nasional 2024/2025</span>
              </motion.div>
              <motion.h1 variants={fadeIn} className="text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
                Generasi Cerdas <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">
                  Mulai dari Nutrisi
                </span>
              </motion.h1>
              <motion.p variants={fadeIn} className="text-lg text-slate-600 mb-8 leading-relaxed">
                Program Makan Bergizi Gratis (MBG) hadir untuk memastikan setiap anak Sekolah Dasar mendapatkan asupan gizi seimbang, membangun fondasi kuat untuk kesehatan, kecerdasan, dan masa depan Indonesia.
              </motion.p>
              <motion.div variants={fadeIn} className="flex flex-wrap gap-4">
                <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-lg hover:shadow-orange-500/30">
                  Kenali Program
                </button>
                <button className="flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 px-8 py-4 rounded-full font-bold text-lg transition-all shadow-sm border border-slate-200">
                  <PlayCircle size={20} className="text-orange-500" />
                  Lihat Video
                </button>
              </motion.div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              {/* Main abstract shaped image container */}
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl aspect-[4/3] transform lg:rotate-3">
                <img 
                  src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=1000" 
                  alt="Healthy food bowl" 
                  className="object-cover w-full h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              </div>
              
              {/* Floating Badge 1 */}
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4"
              >
                <div className="bg-green-100 p-3 rounded-full text-green-600">
                  <Smile size={24} />
                </div>
                <div>
                  <p className="font-bold text-slate-800 text-lg">100%</p>
                  <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Senyum Anak</p>
                </div>
              </motion.div>

              {/* Floating Badge 2 */}
              <motion.div 
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4"
              >
                <div className="bg-blue-100 p-3 rounded-full text-blue-600">
                  <BookOpen size={24} />
                </div>
                <div>
                  <p className="font-bold text-slate-800 text-lg">Lebih Fokus</p>
                  <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Belajar di Kelas</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Kenapa Penting (Tujuan) Section */}
      <section id="tujuan" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Mengapa MBG Sangat Penting?</h2>
            <p className="text-lg text-slate-600">Investasi terbaik untuk sebuah bangsa adalah nutrisi bagi generasi penerusnya. Inilah tujuan utama program kami.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Heart className="text-rose-500" size={32} />,
                bg: "bg-rose-50",
                title: "Pertumbuhan Optimal",
                desc: "Memastikan kecukupan makro dan mikro nutrien harian untuk mencegah stunting dan memaksimalkan tumbuh kembang fisik."
              },
              {
                icon: <BookOpen className="text-blue-500" size={32} />,
                bg: "bg-blue-50",
                title: "Fokus & Konsentrasi",
                desc: "Perut yang terisi makanan bergizi menghilangkan rasa lapar saat pergantian jam pelajaran, meningkatkan daya serap memori anak."
              },
              {
                icon: <ShieldCheck className="text-emerald-500" size={32} />,
                bg: "bg-emerald-50",
                title: "Meringankan Beban",
                desc: "Membantu orang tua dalam menyediakan bekal harian yang memenuhi standar gizi sehingga pemerataan nutrisi tercapai."
              }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className={`${feature.bg} w-16 h-16 rounded-2xl flex items-center justify-center mb-6`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Standar Menu Section */}
      <section id="menu" className="py-20 bg-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">Standar Piring Makanku</h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Setiap porsi makanan dirancang oleh ahli gizi spesialis anak. Kami menggunakan bahan pangan lokal segar, bervariasi setiap harinya untuk mencegah kebosanan.
              </p>

              <div className="space-y-6">
                {[
                  { icon: <Wheat size={24} />, color: "text-amber-500", bg: "bg-amber-100", title: "Karbohidrat Kompleks", desc: "Nasi putih, jagung, atau gandum untuk sumber energi utama." },
                  { icon: <Fish size={24} />, color: "text-blue-500", bg: "bg-blue-100", title: "Protein Hewani & Nabati", desc: "Ayam, ikan, telur, tempe, tahu untuk perbaikan sel otot." },
                  { icon: <Carrot size={24} />, color: "text-orange-500", bg: "bg-orange-100", title: "Sayur Mayor", desc: "Bayam, wortel, brokoli kaya akan serat dan mineral." },
                  { icon: <Milk size={24} />, color: "text-sky-500", bg: "bg-sky-100", title: "Susu Segar", desc: "Sebagai pelengkap kalsium penunjang kepadatan tulang." },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <div className={`${item.bg} ${item.color} p-3 rounded-xl shrink-0`}>
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-slate-800">{item.title}</h4>
                      <p className="text-slate-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border-8 border-white">
                <img 
                  src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=1000" 
                  alt="Kotak bekal sehat" 
                  className="w-full h-auto object-cover"
                />
                
                {/* Visual annotations */}
                <div className="absolute top-1/4 left-1/4 animate-bounce p-2 bg-white/90 backdrop-blur rounded-full shadow-lg text-sm font-bold flex items-center gap-1"><Apple size={16} className="text-red-500"/> Buah</div>
                <div className="absolute bottom-1/3 right-1/4 animate-pulse p-2 bg-white/90 backdrop-blur rounded-full shadow-lg text-sm font-bold flex items-center gap-1"><Fish size={16} className="text-blue-500"/> Protein</div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Tanya Jawab (FAQ)</h2>
            <p className="text-lg text-slate-600">Pertanyaan umum seputar program Makan Bergizi Gratis.</p>
          </div>
          
          <div className="bg-orange-50/50 rounded-3xl p-6 md:p-10 border border-orange-100">
            {[
              {
                q: "Apa itu program Makan Bergizi Gratis (MBG)?",
                a: "MBG adalah program nasional yang bertujuan memberikan makanan bergizi seimbang secara gratis kepada siswa Sekolah Dasar di seluruh Indonesia untuk mendukung pertumbuhan optimal dan kecerdasan anak."
              },
              {
                q: "Siapa saja yang menjadi sasaran program ini?",
                a: "Saat ini, sasaran utamanya adalah seluruh peserta didik di tingkat Sekolah Dasar (SD) yang terdaftar di sekolah negeri maupun swasta yang telah terverifikasi sebagai peserta program."
              },
              {
                q: "Bagaimana standar kebersihan dan keamanan makanan dijamin?",
                a: "Makanan dimasak oleh dapur umum dan mitra katering yang telah lolos uji sertifikasi higienis dari dinas kesehatan daerah, serta menunya disusun dan dipantau ketat oleh ahli gizi."
              },
              {
                q: "Bagaimana cara masyarakat atau pihak swasta ikut berkontribusi?",
                a: "Masyarakat dan perusahaan swasta dapat bergabung sebagai relawan pemantau, donatur bantuan fasilitas dapur, atau penyedia pasokan pangan lokal dengan mendaftar melalui portal kemitraan resmi kami."
              }
            ].map((faq, index) => (
              <FAQItem key={index} question={faq.q} answer={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-orange-500 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_white_1px,_transparent_1px)] [background-size:24px_24px]"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Siap Menyukseskan Program MBG?</h2>
          <p className="text-orange-100 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
            Dibutuhkan kolaborasi seluruh pihak. Mulai dari penyedia pangan lokal, komite sekolah, hingga pakar nutrisi.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-white text-orange-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-50 transition-colors shadow-xl">
              Daftar Sebagai Mitra
            </button>
            <button className="bg-orange-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-700 transition-colors border-2 border-orange-400">
              Hubungi Kami
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-orange-500 p-2 rounded-xl text-white">
                  <Utensils size={24} />
                </div>
                <span className="font-bold text-2xl tracking-tight text-white">MBG<span className="text-orange-500">SD</span></span>
              </div>
              <p className="text-slate-400 max-w-sm mb-6">
                Informasi resmi program Makan Bergizi Gratis (MBG) untuk anak Sekolah Dasar di seluruh Indonesia.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-white mb-4 uppercase tracking-wider text-sm">Tautan Cepat</h4>
              <ul className="space-y-3">
                <li><a href="#beranda" className="hover:text-orange-500 transition-colors">Beranda</a></li>
                <li><a href="#tujuan" className="hover:text-orange-500 transition-colors">Tujuan</a></li>
                <li><a href="#menu" className="hover:text-orange-500 transition-colors">Standar Menu</a></li>
                <li><a href="#faq" className="hover:text-orange-500 transition-colors">FAQ</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-white mb-4 uppercase tracking-wider text-sm">Masuk</h4>
              <ul className="space-y-3">
                <li><Link to="/admin" className="hover:text-orange-500 transition-colors">Admin Login</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-white mb-4 uppercase tracking-wider text-sm">Kontak</h4>
              <ul className="space-y-3 text-slate-400">
                <li>Gedung Kementerian xxx</li>
                <li>pusat@mbg-sd.go.id</li>
                <li>1-500-MBG</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-slate-500">
              © {new Date().getFullYear()} Program Makan Bergizi Gratis SD. All rights reserved.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-slate-500 hover:text-white transition-colors">Twitter</a>
              <a href="#" className="text-slate-500 hover:text-white transition-colors">Instagram</a>
              <a href="#" className="text-slate-500 hover:text-white transition-colors">Facebook</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
