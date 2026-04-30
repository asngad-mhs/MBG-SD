import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  LogOut, 
  Users, 
  Utensils, 
  MapPin, 
  BarChart3,
  Bell,
  Settings,
  Clock,
  CheckCircle2
} from 'lucide-react';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);

  // States for clock in / out
  const [isClockedIn, setIsClockedIn] = useState(() => {
    return localStorage.getItem('adminIsClockedIn') === 'true';
  });
  const [lastActivity, setLastActivity] = useState<string | null>(() => {
    return localStorage.getItem('adminLastActivity');
  });

  useEffect(() => {
    const isAuth = sessionStorage.getItem('isAdmin');
    if (isAuth !== 'true') {
      navigate('/admin');
    } else {
      setIsLoading(false);
    }
  }, [navigate]);

  const handleLogout = () => {
    sessionStorage.removeItem('isAdmin');
    navigate('/');
  };

  const handleClock = () => {
    const now = new Date();
    const timeString = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
    const newState = !isClockedIn;
    setIsClockedIn(newState);
    setLastActivity(timeString);
    
    localStorage.setItem('adminIsClockedIn', String(newState));
    localStorage.setItem('adminLastActivity', timeString);
  };

  if (isLoading) return <div className="min-h-screen bg-slate-50 flex items-center justify-center">Memuat...</div>;

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-slate-300 hidden md:flex flex-col">
        <div className="h-20 flex items-center px-6 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="bg-orange-500 p-1.5 rounded-lg text-white">
              <Utensils size={20} />
            </div>
            <span className="font-bold text-xl tracking-tight text-white">MBG<span className="text-orange-500">Admin</span></span>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto py-6">
          <nav className="flex flex-col gap-1 px-4">
            <a href="#" className="flex items-center gap-3 px-3 py-2.5 bg-orange-600/10 text-orange-500 rounded-lg font-medium">
              <BarChart3 size={20} />
              <span>Ringkasan</span>
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2.5 hover:bg-slate-800 hover:text-white transition-colors rounded-lg font-medium">
              <Users size={20} />
              <span>Data Siswa</span>
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2.5 hover:bg-slate-800 hover:text-white transition-colors rounded-lg font-medium">
              <MapPin size={20} />
              <span>Data Sekolah</span>
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2.5 hover:bg-slate-800 hover:text-white transition-colors rounded-lg font-medium">
              <Utensils size={20} />
              <span>Manajemen Menu</span>
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2.5 hover:bg-slate-800 hover:text-white transition-colors rounded-lg font-medium">
              <Settings size={20} />
              <span>Pengaturan</span>
            </a>
          </nav>
        </div>

        <div className="p-4 border-t border-slate-800">
          <button 
            onClick={handleLogout}
            className="flex w-full items-center gap-3 px-3 py-2.5 text-slate-400 hover:text-rose-400 hover:bg-rose-400/10 transition-colors rounded-lg font-medium"
          >
            <LogOut size={20} />
            <span>Keluar</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0 z-10">
          <div className="flex items-center gap-4 md:hidden">
            <div className="bg-orange-500 p-1.5 rounded-lg text-white">
              <Utensils size={20} />
            </div>
            <span className="font-bold text-xl tracking-tight">MBG<span className="text-orange-500">Admin</span></span>
          </div>
          <h1 className="text-xl font-bold text-slate-800 hidden md:block">Ringkasan Program</h1>
          
          <div className="flex items-center gap-4">
            <button className="text-slate-400 hover:text-slate-600 relative">
              <Bell size={24} />
              <span className="absolute top-0 right-0 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold border border-orange-200">
              A
            </div>
            {/* Mobile Logout functionality */}
            <button 
              onClick={handleLogout}
              className="md:hidden text-slate-400 hover:text-rose-500 ml-2"
            >
              <LogOut size={24} />
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-auto p-6">
          <div className="max-w-6xl mx-auto space-y-6">
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {[
                { title: 'Total Sekolah', value: '452', label: '+12 minggu ini' },
                { title: 'Total Siswa', value: '124.500', label: '+1.500 minggu ini' },
                { title: 'Dapur Umum', value: '89', label: 'Aktif semua' },
                { title: 'Porsi Dibagikan', value: '2.4M', label: 'Total sejak awal' },
              ].map((stat, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <h3 className="text-slate-500 text-sm font-medium mb-2">{stat.title}</h3>
                  <p className="text-3xl font-extrabold text-slate-900 mb-1">{stat.value}</p>
                  <p className="text-xs text-emerald-600 font-medium">{stat.label}</p>
                </div>
              ))}
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Presensi Admin - Masuk / Cek Out */}
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 lg:col-span-1 flex flex-col"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                    <Clock size={20} />
                  </div>
                  <h2 className="text-lg font-bold text-slate-800">Kehadiran (Absensi)</h2>
                </div>
                
                <div className="flex-1 flex flex-col items-center justify-center mb-6">
                  <div className={`w-32 h-32 rounded-full border-4 flex items-center justify-center mb-4 transition-colors ${isClockedIn ? 'border-emerald-500 text-emerald-500' : 'border-slate-200 text-slate-400'}`}>
                    <CheckCircle2 size={48} />
                  </div>
                  <p className="text-sm font-medium text-slate-500">Status Saat Ini:</p>
                  <p className={`text-xl font-bold ${isClockedIn ? 'text-emerald-600' : 'text-slate-600'}`}>
                    {isClockedIn ? 'Sedang Bekerja' : 'Belum Masuk'}
                  </p>
                  {lastActivity && (
                    <p className="text-xs text-slate-400 mt-2">
                      Terakhir {isClockedIn ? 'Masuk' : 'Check-Out'} pada {lastActivity}
                    </p>
                  )}
                </div>

                <button 
                  onClick={handleClock}
                  className={`w-full py-3 px-4 rounded-xl font-bold text-white transition-all shadow-sm ${
                    isClockedIn 
                    ? 'bg-rose-500 hover:bg-rose-600 focus:ring-rose-500' 
                    : 'bg-emerald-500 hover:bg-emerald-600 focus:ring-emerald-500'
                  } focus:outline-none focus:ring-2 focus:ring-offset-2`}
                >
                  {isClockedIn ? 'Keluar / Check Out' : 'Masuk / Check In'}
                </button>
              </motion.div>

              {/* Aktivitas Terbaru */}
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 lg:col-span-2"
              >
                <h2 className="text-lg font-bold text-slate-800 mb-4">Aktivitas Terbaru</h2>
                <div className="space-y-4">
                  {[
                    { text: 'Dapur Umum Kec. Cilandak memperbarui menu harian.', time: '10 menit yang lalu' },
                    { text: 'SDN 01 Pagi mendaftarkan 120 siswa tambahan.', time: '1 jam yang lalu' },
                    { text: 'Inspeksi kualitas gizi harian diselesaikan (Nilai: A).', time: '3 jam yang lalu' },
                  ].map((act, i) => (
                    <div key={i} className="flex items-start gap-4 pb-4 border-b border-slate-100 last:border-0 last:pb-0">
                      <div className="w-2 h-2 rounded-full bg-orange-500 mt-2 shrink-0"></div>
                      <div>
                        <p className="text-slate-800 font-medium text-sm">{act.text}</p>
                        <p className="text-slate-500 text-xs mt-1">{act.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
