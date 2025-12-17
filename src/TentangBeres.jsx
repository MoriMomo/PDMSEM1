import React, { useState, useEffect } from 'react';
import {
    Calendar, CheckCircle, Clock, Code, Cpu, Terminal, BookOpen,
    Users, BarChart, Shield, Menu, X, Play, Pause, RefreshCw,
    Award, DollarSign, Briefcase, MessageSquare, HelpCircle, Star,
    ShoppingCart, MessageCircle, Search, Filter, User, Plus,
    Edit2, Trash2, Crown, Check, Brain, Video, Mic, MicOff,
    PhoneOff, Send, Wallet, Settings, Bell, ChevronRight, XCircle,
    ThumbsUp, Share2, MoreHorizontal, Zap, Activity, Eye, TrendingUp
} from 'lucide-react';

// --- DATA SIMULASI (RICH CONTENT) ---

const RICH_TUTOR_DATA = [
    {
        id: 1, name: "Dimas Saputra", role: "Software Engineer @ Tokopedia", initials: "DS",
        subject: "React & Frontend", price: "Rp 150.000", rating: 4.9, reviews: 128, isOnline: true,
        tags: ["React Hooks", "Redux", "Performance"], color: "from-blue-500 to-cyan-500",
        description: "Praktisi industri. Fokus best practice dan optimasi kode produksi."
    },
    {
        id: 2, name: "Siti Aminah", role: "Data Scientist @ Gojek", initials: "SA",
        subject: "Python & Data Science", price: "Rp 200.000", rating: 5.0, reviews: 85, isOnline: false,
        tags: ["Pandas", "Machine Learning", "SQL"], color: "from-green-500 to-emerald-600",
        description: "Mengajar logika pemrograman data dari nol sampai visualisasi dashboard."
    },
    {
        id: 3, name: "Budi Santoso", role: "Dosen Cyber Security", initials: "BS",
        subject: "Network Security", price: "Rp 120.000", rating: 4.8, reviews: 210, isOnline: true,
        tags: ["Penetration Testing", "Kali Linux", "Ethical Hacking"], color: "from-red-500 to-orange-600",
        description: "Sertifikasi CEH. Spesialisasi keamanan jaringan dan server."
    },
    {
        id: 4, name: "Jessica Tan", role: "UI/UX Designer", initials: "JT",
        subject: "Figma & Design System", price: "Rp 175.000", rating: 4.9, reviews: 56, isOnline: true,
        tags: ["Prototyping", "User Research", "Wireframing"], color: "from-purple-500 to-pink-500",
        description: "Belajar membuat desain aplikasi yang user-friendly dan estetis."
    },
    {
        id: 5, name: "Ahmad Rizky", role: "Backend Golang Dev", initials: "AR",
        subject: "Backend Development", price: "Rp 180.000", rating: 4.7, reviews: 42, isOnline: false,
        tags: ["Golang", "Microservices", "Docker"], color: "from-indigo-500 to-blue-600",
        description: "Membangun sistem backend yang scalable dan high-performance."
    },
    {
        id: 6, name: "Sarah Wijaya", role: "English for IT", initials: "SW",
        subject: "Business English", price: "Rp 100.000", rating: 4.9, reviews: 312, isOnline: true,
        tags: ["Interview Prep", "Technical Writing", "Speaking"], color: "from-yellow-400 to-orange-500",
        description: "Persiapan wawancara kerja internasional dan presentasi teknis."
    }
];

const RICH_FORUM_POSTS = [
    {
        id: 1, author: "RexantGanteng", avatar: "R", role: "Student",
        title: "Error 'Segmentation Fault' di C++ pas pointer, help!",
        content: "Saya lagi ngerjain tugas Linked List, tapi pas compile aman, pas run malah segfault. Ada yang bisa bantu check logic pointer saya?",
        category: "Programming", likes: 45, comments: 12, time: "2 jam yang lalu", isHot: true, viewers: 15
    },
    {
        id: 2, author: "AxelRose", avatar: "A", role: "Premium",
        title: "[DISKUSI] Mending fokus ke Web3 atau AI untuk skripsi tahun depan?",
        content: "Dosen pembimbing nyaranin AI, tapi hype Web3 lagi naik. Kira-kira prospek karir 5 tahun ke depan bagusan mana ya?",
        category: "Karir", likes: 128, comments: 89, time: "5 jam yang lalu", isHot: true, viewers: 42
    },
    {
        id: 3, author: "JessenNoLimit", avatar: "J", role: "Tutor",
        title: "Tips debugging SQL Injection di Virtual Lab Modul 3",
        content: "Banyak yang nyangkut di step 4. Kuncinya ada di sanitasi input 'OR 1=1'. Coba pake payload hex encoding...",
        category: "Cybersec", likes: 230, comments: 45, time: "1 hari yang lalu", isHot: false, viewers: 8
    },
    {
        id: 4, author: "Maba2024", avatar: "M", role: "Student",
        title: "Info magang yang work-life balance nya oke?",
        content: "Lagi cari tempat magang buat semester 6, prefer WFH. Ada rekomendasi startup?",
        category: "Magang", likes: 15, comments: 8, time: "Baru saja", isHot: false, viewers: 3
    }
];

const LIVE_ACTIVITIES = [
    "Budi baru saja membooking Kak Dimas (React)",
    "Diskusi 'Tips Skripsi' bertambah 5 komentar baru",
    "Kak Jessica (UI/UX) baru saja Online",
    "Rina memberikan rating ★★★★★ ke Kak Sarah",
    "Thread baru 'Info Hackathon 2024' dibuat oleh Admin"
];

const TRENDING_TOPICS = ["#SkripsiAI", "#ReactJS", "#LokerMagang", "#CyberSecurity", "#BeasiswaLPDP"];

const TentangBeres = () => {
    // --- Global State ---
    const [view, setView] = useState('landing');
    const [userRole, setUserRole] = useState('guest'); // 'guest', 'student', 'tutor'
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [showLogin, setShowLogin] = useState(false);

    // --- Student State ---
    const [isPremium, setIsPremium] = useState(false);
    const [showUpgradeModal, setShowUpgradeModal] = useState(false);
    const [bookedSessions, setBookedSessions] = useState([
        { id: 1, tutorName: 'Dimas Saputra', initials: 'DS', topic: 'React Hooks Deep Dive', date: 'Today', time: '19:00' }
    ]);
    const [activeSession, setActiveSession] = useState(null);
    const [tasks, setTasks] = useState([
        { id: 1, title: 'Laporan Cybersecurity', subject: 'Network Sec', deadline: 'Besok 23:59', priority: 'high', completed: false },
        { id: 2, title: 'Implementasi Algo Dijkstra', subject: 'Data Struct', deadline: '2 Hari lagi', priority: 'medium', completed: false },
        { id: 3, title: 'Quiz Database', subject: 'Database Sys', deadline: 'Minggu Depan', priority: 'low', completed: true },
    ]);

    // --- Tutor State ---
    const [tutorServices, setTutorServices] = useState([
        { id: 1, title: 'Private React Mentoring', price: 150000, category: 'Web Dev' },
        { id: 2, title: 'Code Review Session', price: 100000, category: 'General' }
    ]);
    const [bookingRequests, setBookingRequests] = useState([
        { id: 101, student: 'Budi Santoso', topic: 'React Hooks Help', time: 'Today, 19:00', status: 'pending', price: 150000 },
        { id: 102, student: 'Siti Aminah', topic: 'Debug Node.js', time: 'Tomorrow, 10:00', status: 'accepted', price: 150000 }
    ]);
    const [tutorEarnings, setTutorEarnings] = useState(4500000);

    // --- Components: Navigation ---
    const Navigation = () => (
        <nav className="flex justify-between items-center p-6 bg-slate-900 text-white sticky top-0 z-50 border-b border-slate-800">
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => { setView('landing'); setUserRole('guest'); }}>
                <div className="bg-cyan-500/20 p-2 rounded-lg border border-cyan-500/50">
                    <Cpu className="h-6 w-6 text-cyan-400" />
                </div>
                <span className="text-xl font-bold tracking-wider">BERES<span className="text-cyan-400">.APP</span></span>
            </div>

            <div className="hidden md:flex space-x-8 items-center">
                {userRole === 'guest' ? (
                    <>
                        <button onClick={() => setView('landing')} className="hover:text-cyan-400 transition">Beranda</button>
                        <button onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-cyan-400 transition">Fitur</button>
                        <button onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-cyan-400 transition">Harga</button>
                        <button onClick={() => setShowLogin(true)} className="hover:text-cyan-400 transition">Masuk</button>
                        <button onClick={() => { setUserRole('student'); setView('dashboard'); }} className="bg-cyan-500 hover:bg-cyan-600 text-slate-900 px-4 py-2 rounded-lg font-bold transition flex items-center shadow-lg shadow-cyan-500/20">
                            Demo Mahasiswa
                        </button>
                    </>
                ) : (
                    <div className="flex items-center space-x-4">
                        <span className="text-xs bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
                            Mode: <span className={userRole === 'tutor' ? "text-emerald-400 font-bold" : "text-cyan-400 font-bold"}>{userRole.toUpperCase()}</span>
                        </span>
                        <button onClick={() => { setUserRole('guest'); setView('landing'); }} className="text-sm text-slate-400 hover:text-white">Keluar</button>
                    </div>
                )}
            </div>

            <div className="md:hidden">
                <button onClick={() => setIsMenuOpen(!isMenuOpen)}><Menu /></button>
            </div>

            {isMenuOpen && (
                <div className="absolute top-20 right-0 w-full bg-slate-900 border-b border-slate-800 p-4 flex flex-col space-y-4 md:hidden">
                    <button onClick={() => { setView('landing'); setIsMenuOpen(false); }} className="text-left text-white py-2">Beranda</button>
                    <button onClick={() => { setShowLogin(true); setIsMenuOpen(false); }} className="text-left text-white py-2">Masuk</button>
                    <button onClick={() => { setView('dashboard'); setUserRole('student'); setIsMenuOpen(false); }} className="text-left text-cyan-400 py-2">Demo Mahasiswa</button>
                </div>
            )}
        </nav>
    );

    // --- Components: Modals ---
    const LoginModal = () => {
        const [activeTab, setActiveTab] = useState('student');
        if (!showLogin) return null;
        return (
            <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
                <div className="bg-slate-900 border border-slate-700 p-8 rounded-2xl w-full max-w-md relative shadow-2xl shadow-cyan-500/10">
                    <button onClick={() => setShowLogin(false)} className="absolute top-4 right-4 text-slate-400 hover:text-white"><X className="h-6 w-6" /></button>
                    <h2 className="text-2xl font-bold text-white mb-6 text-center">Masuk ke BERES</h2>
                    <div className="flex bg-slate-800 p-1 rounded-lg mb-6">
                        <button onClick={() => setActiveTab('student')} className={`flex-1 py-2 rounded-md text-sm font-bold transition ${activeTab === 'student' ? 'bg-slate-700 text-white shadow' : 'text-slate-400'}`}>Murid</button>
                        <button onClick={() => setActiveTab('tutor')} className={`flex-1 py-2 rounded-md text-sm font-bold transition ${activeTab === 'tutor' ? 'bg-emerald-600 text-white shadow' : 'text-slate-400'}`}>Tutor / Provider</button>
                    </div>
                    <div className="space-y-4">
                        <input type="email" placeholder={activeTab === 'student' ? "Email Mahasiswa" : "Email Profesional"} className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-cyan-500 transition" />
                        <input type="password" placeholder="Password" className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-cyan-500 transition" />
                        <button onClick={() => { setUserRole(activeTab); setView(activeTab === 'student' ? 'dashboard' : 'tutor-dashboard'); setShowLogin(false); }} className={`w-full font-bold py-3 rounded-lg transition mt-2 shadow-lg ${activeTab === 'student' ? 'bg-cyan-500 hover:bg-cyan-600 text-slate-900 shadow-cyan-500/20' : 'bg-emerald-500 hover:bg-emerald-600 text-slate-900 shadow-emerald-500/20'}`}>Masuk sebagai {activeTab === 'student' ? 'Murid' : 'Tutor'}</button>
                    </div>
                </div>
            </div>
        );
    };

    const PremiumModal = () => {
        if (!showUpgradeModal) return null;
        return (
            <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-[100] flex items-center justify-center p-4">
                <div className="bg-gradient-to-b from-slate-900 to-slate-950 border border-yellow-500/30 p-8 rounded-2xl w-full max-w-lg relative shadow-[0_0_50px_rgba(234,179,8,0.2)]">
                    <button onClick={() => setShowUpgradeModal(false)} className="absolute top-4 right-4 text-slate-400 hover:text-white"><X className="h-6 w-6" /></button>
                    <div className="text-center mb-8">
                        <div className="inline-flex p-4 bg-yellow-500/10 rounded-full mb-4 border border-yellow-500/30 animate-pulse"><Crown className="h-10 w-10 text-yellow-500" /></div>
                        <h2 className="text-3xl font-bold text-white mb-2">Upgrade to <span className="text-yellow-500">Premium</span></h2>
                        <p className="text-slate-400">Buka potensi penuh akademik kamu.</p>
                    </div>
                    <div className="space-y-4 mb-8">
                        <div className="flex items-center bg-slate-800/50 p-3 rounded-lg border border-slate-700"><CheckCircle className="text-yellow-500 mr-3 h-5 w-5" /><span className="text-white">Akses Unlimited Virtual Lab (24/7)</span></div>
                        <div className="flex items-center bg-slate-800/50 p-3 rounded-lg border border-slate-700"><CheckCircle className="text-yellow-500 mr-3 h-5 w-5" /><span className="text-white">Analitik Produktivitas Mendalam</span></div>
                        <div className="flex items-center bg-slate-800/50 p-3 rounded-lg border border-slate-700"><CheckCircle className="text-yellow-500 mr-3 h-5 w-5" /><span className="text-white">Prioritas Support Tutor</span></div>
                    </div>
                    <div className="flex gap-4">
                        <button onClick={() => setShowUpgradeModal(false)} className="flex-1 bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 rounded-xl transition">Nanti Saja</button>
                        <button onClick={() => { setIsPremium(true); setShowUpgradeModal(false); }} className="flex-1 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-slate-900 font-bold py-3 rounded-xl transition shadow-lg shadow-yellow-500/20">Upgrade (Rp 49rb)</button>
                    </div>
                </div>
            </div>
        );
    };

    // --- LANDING PAGE COMPONENTS (Fixed & Full Content) ---

    const HeroSection = () => (
        <header className="bg-slate-900 text-white pt-20 pb-32 px-6 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <div className="absolute top-10 left-10 w-64 h-64 bg-blue-500 rounded-full blur-3xl"></div>
                <div className="absolute bottom-10 right-10 w-64 h-64 bg-cyan-500 rounded-full blur-3xl"></div>
            </div>
            <div className="max-w-4xl mx-auto relative z-10">
                <div className="inline-block bg-slate-800 rounded-full px-4 py-1 mb-6 border border-cyan-500/30 text-cyan-300 text-sm">
                    Solusi #1 untuk Mahasiswa CS & Cybersecurity
                </div>
                <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
                    Kuasai Waktu.<br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">Taklukkan Materi.</span>
                </h1>
                <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
                    Platform terintegrasi yang menggabungkan manajemen produktivitas cerdas dengan laboratorium virtual interaktif. Stop burnout, mulai berprestasi.
                </p>
                <div className="flex flex-col md:flex-row justify-center gap-4">
                    <button onClick={() => { setView('dashboard'); setUserRole('student'); }} className="bg-cyan-500 hover:bg-cyan-600 text-slate-900 px-8 py-4 rounded-xl font-bold text-lg transition flex items-center justify-center">
                        <Terminal className="mr-2 h-5 w-5" /> Coba Demo Gratis
                    </button>
                    <button className="bg-slate-800 hover:bg-slate-700 border border-slate-700 px-8 py-4 rounded-xl font-bold text-lg transition">Pelajari Lebih Lanjut</button>
                </div>
            </div>
        </header>
    );

    const ProblemSolution = () => (
        <section id="features" className="py-20 bg-slate-950 text-white px-6">
            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <h2 className="text-3xl font-bold mb-6">Tantangan Mahasiswa IT Saat Ini</h2>
                    <div className="space-y-6">
                        <div className="bg-slate-900 p-6 rounded-xl border-l-4 border-red-500">
                            <h3 className="text-xl font-bold flex items-center mb-2"><Clock className="mr-2 text-red-500" /> Manajemen Waktu Buruk</h3>
                            <p className="text-slate-400">Seperti Rexant & Jessen, banyak mahasiswa kewalahan dengan deadline tugas koding yang bertabrakan dengan kegiatan non-akademik.</p>
                        </div>
                        <div className="bg-slate-900 p-6 rounded-xl border-l-4 border-orange-500">
                            <h3 className="text-xl font-bold flex items-center mb-2"><BookOpen className="mr-2 text-orange-500" /> Materi Abstrak & Kompleks</h3>
                            <p className="text-slate-400">Seperti Axel, mahasiswa kesulitan menjembatani teori abstrak dengan praktik nyata, memperlambat proses belajar mandiri.</p>
                        </div>
                    </div>
                </div>
                <div className="relative">
                    <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500 to-blue-600 opacity-20 blur-lg rounded-xl"></div>
                    <div className="relative bg-slate-900 p-8 rounded-xl border border-slate-800">
                        <h3 className="text-2xl font-bold mb-4 text-cyan-400">Solusi BERES.APP</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start"><CheckCircle className="mr-3 text-cyan-500 flex-shrink-0 mt-1" /><span><strong className="text-white">Pilar Produktivitas:</strong> Integrasi jadwal kuliah, peringatan deadline cerdas, dan Pomodoro Timer.</span></li>
                            <li className="flex items-start"><CheckCircle className="mr-3 text-cyan-500 flex-shrink-0 mt-1" /><span><strong className="text-white">Pilar Pembelajaran:</strong> Lab virtual (Pentesting/Coding), modul visual interaktif, dan forum diskusi.</span></li>
                            <li className="flex items-start"><CheckCircle className="mr-3 text-cyan-500 flex-shrink-0 mt-1" /><span><strong className="text-white">Ekosistem Karir:</strong> Marketplace tutor on-demand dan rekrutmen korporat.</span></li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );

    const CourseCatalogSection = () => (
        <section className="py-20 bg-slate-950 text-white px-6">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16"><h2 className="text-3xl font-bold mb-4">Materi Terlaris</h2><p className="text-slate-400">Modul premium pilihan untuk meningkatkan skill coding & cybersecurity kamu.</p></div>
                <div className="grid md:grid-cols-3 gap-8">
                    {/* Card 1 */}
                    <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden hover:border-cyan-500/50 transition group flex flex-col">
                        <div className="h-40 bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center relative"><Shield className="h-20 w-20 text-cyan-500/20 group-hover:text-cyan-500/40 transition duration-500" /><div className="absolute top-4 right-4 bg-yellow-500 text-black text-xs font-bold px-2 py-1 rounded">BEST SELLER</div></div>
                        <div className="p-6 flex-1 flex flex-col">
                            <div className="flex items-center text-xs text-cyan-400 font-bold mb-2"><Shield className="h-3 w-3 mr-1" /> CYBERSECURITY</div>
                            <h3 className="text-xl font-bold text-white mb-2">Ethical Hacking: Zero to Hero</h3>
                            <p className="text-slate-400 text-sm mb-4 line-clamp-2">Panduan lengkap penetration testing, network scanning, dan SQL Injection dengan lab virtual.</p>
                            <div className="flex items-center mb-6 text-sm"><Star className="h-4 w-4 text-yellow-400 fill-yellow-400 mr-1" /><span className="font-bold text-white mr-1">4.9</span><span className="text-slate-500">(1,240 students)</span></div>
                            <div className="mt-auto flex items-center justify-between pt-4 border-t border-slate-800">
                                <div><span className="block text-xs text-slate-500 line-through">Rp 499.000</span><span className="block text-xl font-bold text-white">Rp 199.000</span></div>
                                <button className="bg-cyan-600 hover:bg-cyan-500 text-white p-3 rounded-lg transition"><ShoppingCart className="h-5 w-5" /></button>
                            </div>
                        </div>
                    </div>
                    {/* Card 2 */}
                    <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden hover:border-purple-500/50 transition group flex flex-col">
                        <div className="h-40 bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center relative"><Code className="h-20 w-20 text-purple-500/20 group-hover:text-purple-500/40 transition duration-500" /></div>
                        <div className="p-6 flex-1 flex flex-col">
                            <div className="flex items-center text-xs text-purple-400 font-bold mb-2"><Code className="h-3 w-3 mr-1" /> COMPUTER SCIENCE</div>
                            <h3 className="text-xl font-bold text-white mb-2">Mastering Algorithms (C++)</h3>
                            <p className="text-slate-400 text-sm mb-4 line-clamp-2">Pahami struktur data kompleks dan algoritma sorting untuk persiapan coding interview.</p>
                            <div className="flex items-center mb-6 text-sm"><Star className="h-4 w-4 text-yellow-400 fill-yellow-400 mr-1" /><span className="font-bold text-white mr-1">4.8</span><span className="text-slate-500">(856 students)</span></div>
                            <div className="mt-auto flex items-center justify-between pt-4 border-t border-slate-800">
                                <div><span className="block text-xs text-slate-500 line-through">Rp 350.000</span><span className="block text-xl font-bold text-white">Rp 149.000</span></div>
                                <button className="bg-purple-600 hover:bg-purple-500 text-white p-3 rounded-lg transition"><ShoppingCart className="h-5 w-5" /></button>
                            </div>
                        </div>
                    </div>
                    {/* Card 3 */}
                    <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden hover:border-green-500/50 transition group flex flex-col">
                        <div className="h-40 bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center relative"><Cpu className="h-20 w-20 text-green-500/20 group-hover:text-green-500/40 transition duration-500" /><div className="absolute top-4 right-4 bg-green-500 text-black text-xs font-bold px-2 py-1 rounded">NEW</div></div>
                        <div className="p-6 flex-1 flex flex-col">
                            <div className="flex items-center text-xs text-green-400 font-bold mb-2"><Cpu className="h-3 w-3 mr-1" /> WEB DEVELOPMENT</div>
                            <h3 className="text-xl font-bold text-white mb-2">Fullstack React & Node.js</h3>
                            <p className="text-slate-400 text-sm mb-4 line-clamp-2">Bootcamp intensif membangun aplikasi web modern yang scalable dan aman.</p>
                            <div className="flex items-center mb-6 text-sm"><Star className="h-4 w-4 text-yellow-400 fill-yellow-400 mr-1" /><span className="font-bold text-white mr-1">4.9</span><span className="text-slate-500">(542 students)</span></div>
                            <div className="mt-auto flex items-center justify-between pt-4 border-t border-slate-800">
                                <div><span className="block text-xs text-slate-500 line-through">Rp 600.000</span><span className="block text-xl font-bold text-white">Rp 249.000</span></div>
                                <button className="bg-green-600 hover:bg-green-500 text-white p-3 rounded-lg transition"><ShoppingCart className="h-5 w-5" /></button>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mt-12 text-center"><button className="text-cyan-400 hover:text-cyan-300 font-bold border-b border-cyan-400 pb-1">Lihat Semua Materi →</button></div>
            </div>
        </section>
    );

    const TestimonialsSection = () => (
        <section className="py-20 bg-slate-950 text-white px-6 border-t border-slate-900">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl font-bold mb-12 text-center">Apa Kata Mereka?</h2>
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 relative">
                        <MessageSquare className="absolute top-6 right-6 text-slate-700 h-8 w-8 opacity-20" />
                        <div className="flex items-center mb-4"><div className="h-10 w-10 rounded-full bg-cyan-900 text-cyan-400 flex items-center justify-center font-bold mr-3">R</div><div><p className="font-bold text-white">Rexant</p><p className="text-xs text-slate-500">Cybersecurity Student</p></div></div>
                        <p className="text-slate-400 text-sm leading-relaxed">"Jujur, tadinya saya burnout parah karena tugas numpuk. Fitur <span className="text-cyan-400">Smart Schedule</span> bener-bener nyelamatkan semester ini."</p>
                    </div>
                    <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 relative">
                        <MessageSquare className="absolute top-6 right-6 text-slate-700 h-8 w-8 opacity-20" />
                        <div className="flex items-center mb-4"><div className="h-10 w-10 rounded-full bg-indigo-900 text-indigo-400 flex items-center justify-center font-bold mr-3">A</div><div><p className="font-bold text-white">Axel</p><p className="text-xs text-slate-500">Computer Science Student</p></div></div>
                        <p className="text-slate-400 text-sm leading-relaxed">"Materi kuliah seringnya terlalu abstrak. Pas nyoba <span className="text-indigo-400">Virtual Lab</span> di sini, saya langsung paham konsep SQL Injection."</p>
                    </div>
                    <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 relative">
                        <MessageSquare className="absolute top-6 right-6 text-slate-700 h-8 w-8 opacity-20" />
                        <div className="flex items-center mb-4"><div className="h-10 w-10 rounded-full bg-green-900 text-green-400 flex items-center justify-center font-bold mr-3">J</div><div><p className="font-bold text-white">Jessen</p><p className="text-xs text-slate-500">Mobile Dev Student</p></div></div>
                        <p className="text-slate-400 text-sm leading-relaxed">"Deadline mepet bikin stres. Tapi pake <span className="text-green-400">Pomodoro Mode</span> di app ini beda rasanya. Fokus jadi lebih gampang kejaga."</p>
                    </div>
                </div>
            </div>
        </section>
    );

    const RevenueModel = () => (
        <section id="pricing" className="py-20 bg-slate-900 text-white px-6">
            <div className="max-w-6xl mx-auto text-center mb-16"><h2 className="text-3xl font-bold mb-4">Model Bisnis & Pendapatan</h2><p className="text-slate-400">Keberlanjutan melalui diversifikasi aliran pendapatan.</p></div>
            <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
                <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700 hover:border-cyan-500 transition relative overflow-hidden group">
                    <div className="absolute top-0 right-0 bg-cyan-500 text-xs font-bold px-3 py-1 rounded-bl-lg">B2C</div>
                    <Users className="h-12 w-12 text-cyan-400 mb-6" />
                    <h3 className="text-2xl font-bold mb-2">Langganan Mahasiswa</h3>
                    <p className="text-slate-400 mb-6 text-sm">Freemium model. Akses gratis ke fitur dasar.</p>
                    <ul className="text-left space-y-3 mb-8 text-sm text-slate-300">
                        <li className="flex items-center"><CheckCircle className="h-4 w-4 mr-2 text-cyan-500" /> Analisis Produktivitas</li>
                        <li className="flex items-center"><CheckCircle className="h-4 w-4 mr-2 text-cyan-500" /> Unlimited Virtual Labs</li>
                        <li className="flex items-center"><CheckCircle className="h-4 w-4 mr-2 text-cyan-500" /> Premium Study Materials</li>
                    </ul>
                    <p className="font-bold text-2xl">Rp 49rb<span className="text-sm font-normal text-slate-500">/bulan</span></p>
                </div>
                <div className="bg-gradient-to-b from-slate-800 to-slate-900 p-8 rounded-2xl border border-indigo-500 shadow-lg shadow-indigo-500/20 relative">
                    <div className="absolute top-0 right-0 bg-indigo-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">B2B</div>
                    <Award className="h-12 w-12 text-indigo-400 mb-6" />
                    <h3 className="text-2xl font-bold mb-2">Institusi / Universitas</h3>
                    <p className="text-slate-400 mb-6 text-sm">Lisensi massal untuk meningkatkan performa universitas.</p>
                    <ul className="text-left space-y-3 mb-8 text-sm text-slate-300">
                        <li className="flex items-center"><CheckCircle className="h-4 w-4 mr-2 text-indigo-500" /> Dashboard Analitik Mahasiswa</li>
                        <li className="flex items-center"><CheckCircle className="h-4 w-4 mr-2 text-indigo-500" /> Integrasi LMS Kampus</li>
                        <li className="flex items-center"><CheckCircle className="h-4 w-4 mr-2 text-indigo-500" /> Custom Modul Kurikulum</li>
                    </ul>
                    <button className="w-full bg-indigo-600 hover:bg-indigo-700 py-2 rounded-lg font-bold">Hubungi Sales</button>
                </div>
                <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700 hover:border-cyan-500 transition relative">
                    <div className="absolute top-0 right-0 bg-green-500 text-xs font-bold px-3 py-1 rounded-bl-lg">MARKETPLACE</div>
                    <Briefcase className="h-12 w-12 text-green-400 mb-6" />
                    <h3 className="text-2xl font-bold mb-2">Partner & Karir</h3>
                    <p className="text-slate-400 mb-6 text-sm">Ekosistem penghubung talenta dan edukasi.</p>
                    <ul className="text-left space-y-3 mb-8 text-sm text-slate-300">
                        <li className="flex items-center"><DollarSign className="h-4 w-4 mr-2 text-green-500" /> Komisi Tutor On-Demand</li>
                        <li className="flex items-center"><DollarSign className="h-4 w-4 mr-2 text-green-500" /> Sponsored Content Perusahaan</li>
                        <li className="flex items-center"><DollarSign className="h-4 w-4 mr-2 text-green-500" /> Biaya Rekrutmen Talenta</li>
                    </ul>
                    <div className="text-center font-semibold text-green-400">Komisi & Partnership</div>
                </div>
            </div>
        </section>
    );

    const FAQSection = () => (
        <section className="py-20 bg-slate-900 text-white px-6">
            <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold mb-12 text-center flex items-center justify-center"><HelpCircle className="mr-3 text-cyan-500" /> FAQ</h2>
                <div className="space-y-4">
                    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:border-cyan-500/50 transition cursor-pointer">
                        <h3 className="font-bold text-lg mb-2 text-white">Apakah BERES.APP gratis?</h3>
                        <p className="text-slate-400 text-sm">Kami menggunakan model Freemium. Anda bisa mendaftar gratis untuk mengakses fitur dasar manajemen waktu. Untuk akses penuh ke Virtual Lab dan Analitik Mendalam, tersedia langganan premium yang terjangkau bagi mahasiswa.</p>
                    </div>
                    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:border-cyan-500/50 transition cursor-pointer">
                        <h3 className="font-bold text-lg mb-2 text-white">Apakah materi lab sesuai dengan kurikulum kampus?</h3>
                        <p className="text-slate-400 text-sm">Ya, modul pembelajaran kami dirancang berdasarkan kurikulum Computer Science standar universitas terkemuka, mencakup topik seperti Algoritma, Keamanan Jaringan, dan Struktur Data.</p>
                    </div>
                    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:border-cyan-500/50 transition cursor-pointer">
                        <h3 className="font-bold text-lg mb-2 text-white">Bagaimana cara institusi bekerjasama?</h3>
                        <p className="text-slate-400 text-sm">Universitas dapat menghubungi tim B2B kami untuk mendapatkan demo dashboard institusi. Kami menyediakan integrasi API ke sistem LMS kampus yang sudah ada.</p>
                    </div>
                </div>
            </div>
        </section>
    );

    // --- Tutor Specific Views ---
    const TutorSidebar = () => (
        <div className="w-64 bg-slate-900 border-r border-slate-800 hidden md:flex flex-col h-screen fixed left-0 top-0 pt-20">
            <div className="px-6 py-4">
                <h3 className="text-xs uppercase text-slate-500 font-bold mb-4">Tutor Menu</h3>
                <nav className="space-y-2">
                    <button onClick={() => setView('tutor-dashboard')} className={`w-full flex items-center px-4 py-3 rounded-lg transition ${view === 'tutor-dashboard' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'text-slate-400 hover:bg-slate-800'}`}><BarChart className="mr-3 h-5 w-5" /> Ringkasan</button>
                    <button onClick={() => setView('manage-services')} className={`w-full flex items-center px-4 py-3 rounded-lg transition ${view === 'manage-services' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'text-slate-400 hover:bg-slate-800'}`}><Briefcase className="mr-3 h-5 w-5" /> Katalog Layanan</button>
                    <button onClick={() => setView('booking-requests')} className={`w-full flex items-center px-4 py-3 rounded-lg transition ${view === 'booking-requests' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'text-slate-400 hover:bg-slate-800'}`}><div className="relative mr-3"><Bell className="h-5 w-5" /><span className="absolute -top-1 -right-1 h-2 w-2 bg-red-500 rounded-full"></span></div> Pesanan Masuk</button>
                    <button onClick={() => setView('tutor-analytics')} className={`w-full flex items-center px-4 py-3 rounded-lg transition ${view === 'tutor-analytics' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'text-slate-400 hover:bg-slate-800'}`}><Wallet className="mr-3 h-5 w-5" /> Pendapatan</button>
                </nav>
            </div>
            <div className="mt-auto p-6 border-t border-slate-800"><div className="flex items-center"><div className="h-10 w-10 rounded-full bg-emerald-600 flex items-center justify-center font-bold text-white">T</div><div className="ml-3"><p className="text-sm font-bold text-white">Mr. Tutor</p><p className="text-xs text-emerald-400">Verified Provider</p></div></div></div>
        </div>
    );

    const TutorDashboardView = () => (
        <div className="p-8">
            <h2 className="text-2xl font-bold text-white mb-6">Halo, Pak Tutor! 👋</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-slate-800 p-6 rounded-xl border border-slate-700"><div className="flex justify-between items-center mb-4"><h3 className="text-slate-400 text-sm">Total Pendapatan</h3><Wallet className="text-emerald-500 h-5 w-5" /></div><p className="text-3xl font-bold text-white">Rp 4.5 Jt</p><p className="text-xs text-emerald-400 mt-2">+12% bulan ini</p></div>
                <div className="bg-slate-800 p-6 rounded-xl border border-slate-700"><div className="flex justify-between items-center mb-4"><h3 className="text-slate-400 text-sm">Sesi Aktif</h3><Video className="text-blue-500 h-5 w-5" /></div><p className="text-3xl font-bold text-white">2 Sesi</p><p className="text-xs text-slate-500 mt-2">Hari ini</p></div>
                <div className="bg-slate-800 p-6 rounded-xl border border-slate-700"><div className="flex justify-between items-center mb-4"><h3 className="text-slate-400 text-sm">Rating Siswa</h3><Star className="text-yellow-500 h-5 w-5" /></div><p className="text-3xl font-bold text-white">4.9</p><p className="text-xs text-slate-500 mt-2">Dari 50 ulasan</p></div>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-slate-800 rounded-xl border border-slate-700 p-6"><h3 className="font-bold text-white mb-4">Permintaan Terbaru</h3><div className="space-y-3">{bookingRequests.filter(r => r.status === 'pending').length === 0 ? (<p className="text-slate-500 text-sm">Tidak ada permintaan baru.</p>) : (bookingRequests.filter(r => r.status === 'pending').map(req => (<div key={req.id} className="flex justify-between items-center bg-slate-700/30 p-3 rounded-lg border border-slate-700"><div><p className="text-white font-bold text-sm">{req.student}</p><p className="text-xs text-slate-400">{req.topic}</p></div><button onClick={() => setView('booking-requests')} className="text-xs bg-emerald-600 text-white px-3 py-1 rounded">Review</button></div>)))}</div></div>
                <div className="bg-slate-800 rounded-xl border border-slate-700 p-6"><h3 className="font-bold text-white mb-4">Sesi Berikutnya</h3><div className="bg-gradient-to-r from-emerald-900 to-slate-900 p-4 rounded-lg border border-emerald-500/30"><div className="flex justify-between items-start mb-4"><div><h4 className="text-white font-bold">Siti Aminah</h4><p className="text-xs text-emerald-300">Topik: Debug Node.js</p></div><span className="bg-slate-900 text-white text-xs px-2 py-1 rounded">Besok, 10:00</span></div><button className="w-full bg-slate-700 text-slate-400 cursor-not-allowed py-2 rounded text-sm font-bold">Belum dimulai</button></div></div>
            </div>
        </div>
    );

    const ManageServicesView = () => {
        const [newService, setNewService] = useState({ title: '', price: '' });
        const handleAddService = () => { if (!newService.title) return; setTutorServices([...tutorServices, { id: Date.now(), title: newService.title, price: parseInt(newService.price) || 0, category: 'Custom' }]); setNewService({ title: '', price: '' }); };
        const handleDeleteService = (id) => { setTutorServices(tutorServices.filter(s => s.id !== id)); };
        return (
            <div className="p-8">
                <h2 className="text-2xl font-bold text-white mb-6">Katalog Layanan</h2>
                <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 mb-8"><h3 className="text-white font-bold mb-4 flex items-center"><Plus className="h-4 w-4 mr-2" /> Tambah Layanan Baru</h3><div className="flex gap-4"><input type="text" placeholder="Nama Layanan (mis: Private Python)" className="flex-1 bg-slate-900 border border-slate-600 rounded-lg p-2 text-white text-sm outline-none" value={newService.title} onChange={(e) => setNewService({ ...newService, title: e.target.value })} /><input type="number" placeholder="Harga (Rp)" className="w-32 bg-slate-900 border border-slate-600 rounded-lg p-2 text-white text-sm outline-none" value={newService.price} onChange={(e) => setNewService({ ...newService, price: e.target.value })} /><button onClick={handleAddService} className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-lg font-bold text-sm">Simpan</button></div></div>
                <div className="grid gap-4">{tutorServices.map(service => (<div key={service.id} className="bg-slate-800 p-4 rounded-xl border border-slate-700 flex justify-between items-center"><div><h4 className="text-white font-bold">{service.title}</h4><p className="text-xs text-slate-400">{service.category} • Rp {service.price.toLocaleString()}/jam</p></div><div className="flex gap-2"><button className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded"><Edit2 className="h-4 w-4" /></button><button onClick={() => handleDeleteService(service.id)} className="p-2 text-red-400 hover:text-red-300 hover:bg-slate-700 rounded"><Trash2 className="h-4 w-4" /></button></div></div>))}</div>
            </div>
        );
    };

    const BookingRequestsView = () => {
        const handleAccept = (id) => { setBookingRequests(bookingRequests.map(req => req.id === id ? { ...req, status: 'accepted' } : req)); };
        const handleReject = (id) => { setBookingRequests(bookingRequests.map(req => req.id === id ? { ...req, status: 'rejected' } : req)); };
        const handleStartSession = (req) => { setActiveSession({ tutorName: req.student, initials: req.student.substring(0, 2).toUpperCase() }); setView('session-room'); };
        return (
            <div className="p-8">
                <h2 className="text-2xl font-bold text-white mb-6">Pesanan Masuk</h2>
                <div className="space-y-4">{bookingRequests.map(req => (<div key={req.id} className="bg-slate-800 p-6 rounded-xl border border-slate-700 flex flex-col md:flex-row justify-between items-center gap-4"><div className="flex items-center w-full"><div className={`h-12 w-12 rounded-full flex items-center justify-center font-bold text-slate-900 mr-4 ${req.status === 'accepted' ? 'bg-green-500' : 'bg-slate-500'}`}>{req.student.substring(0, 1)}</div><div><h4 className="text-white font-bold text-lg">{req.student}</h4><p className="text-slate-400 text-sm">{req.topic} • <span className="text-emerald-400">Rp {req.price.toLocaleString()}</span></p><p className="text-xs text-slate-500">{req.time}</p></div></div><div className="flex gap-3 w-full md:w-auto">{req.status === 'pending' && (<><button onClick={() => handleReject(req.id)} className="flex-1 md:flex-none border border-red-500 text-red-500 px-4 py-2 rounded-lg text-sm font-bold hover:bg-red-500/10">Tolak</button><button onClick={() => handleAccept(req.id)} className="flex-1 md:flex-none bg-emerald-600 text-white px-6 py-2 rounded-lg text-sm font-bold hover:bg-emerald-500">Terima</button></>)}{req.status === 'accepted' && (<button onClick={() => handleStartSession(req)} className="flex-1 md:flex-none bg-blue-600 text-white px-6 py-2 rounded-lg text-sm font-bold hover:bg-blue-500 flex items-center justify-center"><Video className="h-4 w-4 mr-2" /> Mulai Sesi</button>)}{req.status === 'rejected' && (<span className="text-red-500 text-sm font-bold bg-red-500/10 px-4 py-2 rounded">Ditolak</span>)}</div></div>))}</div>
            </div>
        );
    };

    const TutorAnalyticsView = () => (
        <div className="p-8">
            <h2 className="text-2xl font-bold text-white mb-6">Analitik & Pendapatan</h2>
            <div className="bg-slate-800 h-64 rounded-xl border border-slate-700 flex items-center justify-center mb-8"><p className="text-slate-500">Grafik Pendapatan Bulanan akan muncul di sini.</p></div>
            <div className="grid grid-cols-2 gap-6"><div className="bg-slate-800 p-6 rounded-xl border border-slate-700"><h4 className="text-slate-400 text-sm mb-2">Total Siswa</h4><p className="text-3xl font-bold text-white">24</p></div><div className="bg-slate-800 p-6 rounded-xl border border-slate-700"><h4 className="text-slate-400 text-sm mb-2">Jam Mengajar</h4><p className="text-3xl font-bold text-white">48 Jam</p></div></div>
        </div>
    );

    // --- Student Specific Components ---
    const SidebarStudent = () => (
        <div className="w-64 bg-slate-900 border-r border-slate-800 hidden md:flex flex-col h-screen fixed left-0 top-0 pt-20">
            <div className="px-6 py-4">
                <h3 className="text-xs uppercase text-slate-500 font-bold mb-4">Menu Utama</h3>
                <nav className="space-y-2">
                    <button onClick={() => setView('dashboard')} className={`w-full flex items-center px-4 py-3 rounded-lg transition ${view === 'dashboard' ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' : 'text-slate-400 hover:bg-slate-800'}`}><BarChart className="mr-3 h-5 w-5" /> Dashboard</button>
                    <button onClick={() => setView('ai-study')} className={`w-full flex items-center px-4 py-3 rounded-lg transition ${view === 'ai-study' ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' : 'text-slate-400 hover:bg-slate-800'}`}><Brain className="mr-3 h-5 w-5" /> AI Study Partner</button>
                    <button onClick={() => setView('pomodoro')} className={`w-full flex items-center px-4 py-3 rounded-lg transition ${view === 'pomodoro' ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' : 'text-slate-400 hover:bg-slate-800'}`}><Clock className="mr-3 h-5 w-5" /> Focus Timer</button>
                    <button onClick={() => setView('lab')} className={`w-full flex items-center px-4 py-3 rounded-lg transition ${view === 'lab' ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' : 'text-slate-400 hover:bg-slate-800'}`}><Terminal className="mr-3 h-5 w-5" /> Virtual Lab</button>
                    <button onClick={() => setView('tutors')} className={`w-full flex items-center px-4 py-3 rounded-lg transition ${view === 'tutors' ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' : 'text-slate-400 hover:bg-slate-800'}`}><Users className="mr-3 h-5 w-5" /> Tutor Market</button>
                    <button onClick={() => setView('forum')} className={`w-full flex items-center px-4 py-3 rounded-lg transition ${view === 'forum' ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' : 'text-slate-400 hover:bg-slate-800'}`}><MessageCircle className="mr-3 h-5 w-5" /> Forum Diskusi</button>
                </nav>
                {!isPremium && (<div className="mt-8 bg-gradient-to-br from-slate-800 to-slate-900 border border-yellow-500/30 rounded-xl p-4 relative overflow-hidden group cursor-pointer" onClick={() => setShowUpgradeModal(true)}><div className="absolute top-0 right-0 p-1 opacity-20 group-hover:opacity-40 transition"><Crown className="h-12 w-12 text-yellow-500" /></div><h4 className="font-bold text-white text-sm mb-1 relative z-10">Upgrade Pro 👑</h4><p className="text-xs text-slate-400 mb-3 relative z-10">Dapatkan akses lab tanpa batas & analitik.</p><button className="w-full bg-yellow-600 hover:bg-yellow-500 text-slate-900 text-xs font-bold py-2 rounded transition relative z-10">Upgrade</button></div>)}
            </div>
            <div className="mt-auto p-6 border-t border-slate-800"><div className="flex items-center cursor-pointer hover:bg-slate-800 p-2 rounded-lg transition"><div className={`h-10 w-10 rounded-full flex items-center justify-center font-bold text-slate-900 relative ${isPremium ? 'bg-gradient-to-tr from-yellow-400 to-yellow-600' : 'bg-gradient-to-tr from-cyan-400 to-blue-500'}`}>A{isPremium && <div className="absolute -top-1 -right-1 bg-yellow-500 border-2 border-slate-900 rounded-full p-0.5"><Crown className="h-2 w-2 text-white" /></div>}</div><div className="ml-3"><p className="text-sm font-bold text-white flex items-center">Axel {isPremium && <span className="ml-2 text-[10px] bg-yellow-500 text-black px-1 rounded font-extrabold">PRO</span>}</p><p className="text-xs text-slate-500">Student</p></div></div></div>
        </div>
    );

    // --- Student Views (Dashboard, Lab, etc) ---
    const DashboardView = () => {
        const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
        const [editingTask, setEditingTask] = useState(null);
        const [taskForm, setTaskForm] = useState({ title: '', subject: '', deadline: '', priority: 'medium' });

        const openAddModal = () => { setEditingTask(null); setTaskForm({ title: '', subject: '', deadline: '', priority: 'medium' }); setIsTaskModalOpen(true); };
        const openEditModal = (task) => { setEditingTask(task); setTaskForm(task); setIsTaskModalOpen(true); };
        const handleDeleteTask = (id) => { setTasks(tasks.filter(t => t.id !== id)); };
        const handleToggleComplete = (id) => { setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t)); };
        const handleSaveTask = () => {
            if (editingTask) { setTasks(tasks.map(t => t.id === editingTask.id ? { ...taskForm, id: t.id, completed: t.completed } : t)); }
            else { const newTask = { ...taskForm, id: Date.now(), completed: false }; setTasks([...tasks, newTask]); }
            setIsTaskModalOpen(false);
        };

        const handleAttendSession = (session) => { setActiveSession(session); setView('session-room'); };

        return (
            <div className="p-8">
                <h2 className="text-2xl font-bold text-white mb-6">Halo, Axel! 👋</h2>
                {bookedSessions.length > 0 && (
                    <div className="mb-8 animate-in fade-in slide-in-from-top-4 duration-500">
                        <h3 className="text-slate-400 text-sm font-bold mb-3 uppercase tracking-wider">Jadwal Sesi Privat</h3>
                        <div className="grid gap-4">
                            {bookedSessions.map(session => (
                                <div key={session.id} className="bg-gradient-to-r from-indigo-900 to-slate-900 border border-indigo-500/50 p-4 rounded-xl flex justify-between items-center shadow-lg shadow-indigo-500/10">
                                    <div className="flex items-center"><div className="h-12 w-12 rounded-full bg-slate-800 border border-slate-600 flex items-center justify-center font-bold text-white mr-4">{session.initials}</div><div><h4 className="text-white font-bold">{session.tutorName}</h4><p className="text-xs text-indigo-300">Topik: {session.topic}</p></div></div>
                                    <div className="flex items-center"><span className="text-xs text-slate-400 mr-4 bg-slate-800 px-2 py-1 rounded">19:00 WIB</span><button onClick={() => handleAttendSession(session)} className="bg-green-600 hover:bg-green-500 text-white text-xs font-bold px-4 py-2 rounded-lg flex items-center transition animate-pulse shadow-lg shadow-green-500/20"><Video className="h-3 w-3 mr-2" /> Masuk Room</button></div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700"><div className="flex justify-between items-center mb-4"><h3 className="text-slate-400 text-sm">Tugas Pending</h3><Calendar className="text-cyan-500 h-5 w-5" /></div><p className="text-3xl font-bold text-white">{tasks.filter(t => !t.completed).length} Tugas</p><p className="text-xs text-red-400 mt-2">Jangan lupa deadline!</p></div>
                    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700"><div className="flex justify-between items-center mb-4"><h3 className="text-slate-400 text-sm">Progress Lab</h3><Terminal className="text-purple-500 h-5 w-5" /></div><p className="text-3xl font-bold text-white">75%</p><p className="text-xs text-green-400 mt-2">Network Security Module</p></div>
                    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700"><div className="flex justify-between items-center mb-4"><h3 className="text-slate-400 text-sm">Status Akun</h3><Crown className={`${isPremium ? 'text-yellow-500' : 'text-slate-500'} h-5 w-5`} /></div><p className={`text-3xl font-bold ${isPremium ? 'text-yellow-500' : 'text-white'}`}>{isPremium ? 'Premium' : 'Free'}</p>{!isPremium && <button onClick={() => setShowUpgradeModal(true)} className="text-xs text-cyan-400 mt-2 hover:underline">Upgrade sekarang</button>}</div>
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                    <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden flex flex-col">
                        <div className="p-6 border-b border-slate-700 flex justify-between items-center"><h3 className="font-bold text-white mb-4">Daftar Tugas</h3><div className="flex space-x-2"><button onClick={openAddModal} className="text-xs bg-cyan-600 hover:bg-cyan-500 text-white px-3 py-1.5 rounded flex items-center transition"><Plus className="h-3 w-3 mr-1" /> Tambah</button></div></div>
                        <div className="p-6 space-y-4 flex-1 overflow-y-auto max-h-[400px]">
                            {tasks.length === 0 ? (<div className="text-center py-8 text-slate-500">Belum ada tugas. Tambahkan tugas baru!</div>) : (tasks.map(task => (
                                <div key={task.id} className={`flex items-center p-3 rounded-lg border transition group ${task.completed ? 'bg-slate-800/50 border-slate-800 opacity-50' : 'bg-slate-700/30 border-slate-700'}`}>
                                    <div className={`h-3 w-3 rounded-full mr-4 flex-shrink-0 ${task.priority === 'high' ? 'bg-red-500' : task.priority === 'medium' ? 'bg-orange-500' : 'bg-blue-500'}`}></div>
                                    <div className="flex-1 min-w-0"><h4 className={`text-white font-medium truncate ${task.completed ? 'line-through text-slate-500' : ''}`}>{task.title}</h4><p className="text-xs text-slate-400 truncate">{task.subject} • {task.deadline}</p></div>
                                    <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button onClick={() => handleToggleComplete(task.id)} className={`p-1.5 rounded hover:bg-slate-600 ${task.completed ? 'text-green-500' : 'text-slate-400'}`}><CheckCircle className="h-4 w-4" /></button>
                                        <button onClick={() => openEditModal(task)} className="p-1.5 rounded hover:bg-slate-600 text-blue-400"><Edit2 className="h-4 w-4" /></button>
                                        <button onClick={() => handleDeleteTask(task.id)} className="p-1.5 rounded hover:bg-slate-600 text-red-400"><Trash2 className="h-4 w-4" /></button>
                                    </div>
                                </div>
                            )))}
                        </div>
                    </div>
                    <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
                        <div className="p-6 border-b border-slate-700"><h3 className="font-bold text-white">Lanjut Belajar</h3></div>
                        <div className="p-6"><div className="bg-slate-900 rounded-lg p-4 border border-slate-700 mb-4"><div className="flex items-center mb-3"><Shield className="text-cyan-400 h-6 w-6 mr-3" /><h4 className="text-white font-bold">Penetration Testing Basics</h4></div><div className="w-full bg-slate-700 h-2 rounded-full mb-2"><div className="bg-cyan-500 h-2 rounded-full" style={{ width: '60%' }}></div></div><p className="text-xs text-slate-400 text-right">Modul 3/5 Selesai</p><button onClick={() => setView('lab')} className="w-full mt-4 bg-cyan-600/20 text-cyan-400 py-2 rounded font-medium hover:bg-cyan-600/30 transition border border-cyan-500/30">Lanjutkan Lab Virtual</button></div></div>
                    </div>
                </div>
                {isTaskModalOpen && (
                    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[60] p-4">
                        <div className="bg-slate-900 border border-slate-700 rounded-xl w-full max-w-sm p-6 shadow-xl">
                            <h3 className="text-xl font-bold text-white mb-4">{editingTask ? 'Edit Tugas' : 'Tambah Tugas Baru'}</h3>
                            <div className="space-y-3">
                                <div><label className="text-xs text-slate-400 block mb-1">Judul Tugas</label><input type="text" value={taskForm.title} onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })} className="w-full bg-slate-800 border border-slate-700 rounded p-2 text-white text-sm outline-none" /></div>
                                <div><label className="text-xs text-slate-400 block mb-1">Mata Kuliah</label><input type="text" value={taskForm.subject} onChange={(e) => setTaskForm({ ...taskForm, subject: e.target.value })} className="w-full bg-slate-800 border border-slate-700 rounded p-2 text-white text-sm outline-none" /></div>
                                <div><label className="text-xs text-slate-400 block mb-1">Deadline (Teks)</label><input type="text" value={taskForm.deadline} onChange={(e) => setTaskForm({ ...taskForm, deadline: e.target.value })} placeholder="Contoh: Besok, 20 Okt" className="w-full bg-slate-800 border border-slate-700 rounded p-2 text-white text-sm outline-none" /></div>
                                <div><label className="text-xs text-slate-400 block mb-1">Prioritas</label><select value={taskForm.priority} onChange={(e) => setTaskForm({ ...taskForm, priority: e.target.value })} className="w-full bg-slate-800 border border-slate-700 rounded p-2 text-white text-sm outline-none"><option value="high">Tinggi (Merah)</option><option value="medium">Sedang (Oranye)</option><option value="low">Rendah (Biru)</option></select></div>
                            </div>
                            <div className="flex gap-3 mt-6"><button onClick={() => setIsTaskModalOpen(false)} className="flex-1 bg-slate-800 text-slate-300 py-2 rounded text-sm hover:bg-slate-700 transition">Batal</button><button onClick={handleSaveTask} className="flex-1 bg-cyan-600 text-white py-2 rounded text-sm font-bold hover:bg-cyan-500 transition">Simpan</button></div>
                        </div>
                    </div>
                )}
            </div>
        );
    };

    const AiStudyView = () => {
        const [messages, setMessages] = useState([{ id: 1, text: "Halo Axel! Saya AI Study Partner kamu. Ada materi coding atau konsep yang ingin kita bahas hari ini?", sender: 'ai' }]);
        const [inputText, setInputText] = useState("");
        const handleSendMessage = () => {
            if (inputText.trim() === "") return;
            const newMsg = { id: Date.now(), text: inputText, sender: 'user' };
            setMessages(prev => [...prev, newMsg]);
            setInputText("");
            setTimeout(() => {
                setMessages(prev => [...prev, { id: Date.now() + 1, text: "Menarik! Mari kita bedah konsep itu...", sender: 'ai' }]);
            }, 1000);
        };
        return (
            <div className="flex flex-col h-full bg-slate-900">
                <div className="p-6 border-b border-slate-800 bg-slate-900 flex justify-between items-center">
                    <div className="flex items-center"><div className="h-10 w-10 bg-cyan-500/20 rounded-full flex items-center justify-center mr-3"><Brain className="h-6 w-6 text-cyan-400" /></div><div><h2 className="text-lg font-bold text-white">AI Study Partner</h2><p className="text-xs text-slate-400 flex items-center"><span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span> Online</p></div></div>
                </div>
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                    {messages.map((msg) => (
                        <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[80%] rounded-2xl p-4 ${msg.sender === 'user' ? 'bg-cyan-600 text-white' : 'bg-slate-800 text-slate-300 border border-slate-700'}`}><p className="text-sm">{msg.text}</p></div>
                        </div>
                    ))}
                </div>
                <div className="p-4 border-t border-slate-800 bg-slate-900">
                    <div className="flex items-center bg-slate-800 rounded-full px-4 py-2 border border-slate-700"><input type="text" className="flex-1 bg-transparent border-none focus:ring-0 text-white outline-none" placeholder="Tanya sesuatu..." value={inputText} onChange={(e) => setInputText(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()} /><button onClick={handleSendMessage} className="ml-2 p-2 bg-cyan-500 rounded-full text-slate-900"><Send className="h-4 w-4" /></button></div>
                </div>
            </div>
        );
    };

    const SessionRoomView = () => {
        if (!activeSession) return <div className="p-8 text-white">No active session.</div>;
        return (
            <div className="h-full bg-black flex flex-col relative">
                <div className="absolute top-0 left-0 w-full p-4 flex justify-between items-center z-10 bg-gradient-to-b from-black/80 to-transparent">
                    <div className="flex items-center text-white"><div className="h-2 w-2 bg-red-500 rounded-full mr-2 animate-pulse"></div><span className="font-mono text-sm">LIVE • {activeSession.tutorName}</span></div>
                    <div className="bg-black/50 px-3 py-1 rounded text-xs text-slate-300">00:15:32</div>
                </div>
                <div className="flex-1 flex items-center justify-center p-4">
                    <div className="w-full h-full bg-slate-800 rounded-xl overflow-hidden relative flex items-center justify-center border border-slate-700">
                        <div className="text-center"><div className="h-24 w-24 bg-slate-700 rounded-full mx-auto mb-4 flex items-center justify-center"><span className="text-3xl font-bold text-slate-500">{activeSession.initials}</span></div><p className="text-slate-400">Waiting for video stream...</p></div>
                        <div className="absolute bottom-4 right-4 w-48 h-36 bg-slate-900 rounded-lg border border-slate-600 shadow-xl flex items-center justify-center"><div className="flex flex-col items-center"><User className="h-8 w-8 text-slate-500 mb-2" /><p className="text-xs text-slate-500">You</p></div></div>
                    </div>
                </div>
                <div className="h-20 bg-slate-900 border-t border-slate-800 flex items-center justify-center space-x-4">
                    <button className="p-4 rounded-full bg-slate-800 text-white hover:bg-slate-700 transition"><Mic className="h-5 w-5" /></button>
                    <button className="p-4 rounded-full bg-slate-800 text-white hover:bg-slate-700 transition"><Video className="h-5 w-5" /></button>
                    <button onClick={() => { setActiveSession(null); setView(userRole === 'tutor' ? 'booking-requests' : 'dashboard'); }} className="p-4 rounded-full bg-red-600 text-white hover:bg-red-700 transition px-8 flex items-center"><PhoneOff className="h-5 w-5 mr-2" /> End Call</button>
                </div>
            </div>
        );
    };

    // --- REPLACED: NEW RAMAI TUTOR MARKET ---
    const TutorMarketView = () => {
        const [searchTerm, setSearchTerm] = useState('');
        const [tickerIdx, setTickerIdx] = useState(0);

        useEffect(() => {
            const interval = setInterval(() => {
                setTickerIdx(prev => (prev + 1) % LIVE_ACTIVITIES.length);
            }, 4000);
            return () => clearInterval(interval);
        }, []);

        const handleBookSession = (tutorName, initials, topic) => {
            const newSession = { id: Date.now(), tutorName, initials, topic, date: 'Today', time: '19:00' };
            setBookedSessions([...bookedSessions, newSession]);
            alert(`Sesi dengan ${tutorName} berhasil dipesan! Cek Dashboard.`);
        };

        return (
            <div className="h-full flex flex-col bg-slate-950 overflow-hidden">
                {/* Live Activity Ticker */}
                <div className="bg-blue-900/50 text-blue-100 text-xs py-2 px-6 flex items-center border-b border-blue-800/50">
                    <Zap className="w-3 h-3 text-yellow-400 fill-yellow-400 mr-2" />
                    <span className="font-bold text-yellow-400 mr-2">LIVE:</span>
                    <span className="animate-fade-in">{LIVE_ACTIVITIES[tickerIdx]}</span>
                </div>

                <div className="p-8 overflow-y-auto pb-20">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                        <div>
                            <h2 className="text-2xl font-bold text-white">Tutor Market</h2>
                            <div className="flex items-center gap-2 mt-1">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                                </span>
                                <p className="text-slate-400 text-sm">142 tutor sedang online sekarang</p>
                            </div>
                        </div>
                        <div className="relative w-full md:w-64">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                            <input
                                type="text"
                                placeholder="Cari skill (React, Python...)"
                                className="w-full pl-9 pr-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white text-sm focus:outline-none focus:border-cyan-500"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {RICH_TUTOR_DATA.filter(t => t.subject.toLowerCase().includes(searchTerm.toLowerCase()) || t.name.toLowerCase().includes(searchTerm.toLowerCase())).map((tutor) => (
                            <div key={tutor.id} className="bg-slate-800 rounded-xl border border-slate-700 p-6 hover:border-cyan-500/50 transition group flex flex-col">
                                {tutor.rating >= 4.9 && (
                                    <div className="absolute top-0 right-0 bg-yellow-600 text-white text-[10px] font-bold px-3 py-1 rounded-bl-lg z-10 shadow-sm">TOP RATED</div>
                                )}

                                <div className="flex items-start mb-4">
                                    <div className="relative mr-4">
                                        <div className={`h-16 w-16 rounded-full bg-gradient-to-br ${tutor.color} flex items-center justify-center font-bold text-xl text-white border-2 border-slate-700 shadow-lg`}>
                                            {tutor.initials}
                                        </div>
                                        <div className={`absolute bottom-0 right-0 w-4 h-4 border-2 border-slate-800 rounded-full ${tutor.isOnline ? 'bg-green-500' : 'bg-slate-500'}`} title={tutor.isOnline ? "Online" : "Offline"}></div>
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-white text-lg leading-tight group-hover:text-cyan-400 transition">{tutor.name}</h3>
                                        <p className="text-xs text-slate-400 mt-1">{tutor.role}</p>
                                        <div className="flex items-center mt-2 text-yellow-500 text-xs font-bold bg-yellow-500/10 px-2 py-0.5 rounded w-fit">
                                            <Star className="w-3 h-3 fill-current mr-1" />
                                            {tutor.rating} <span className="text-slate-500 ml-1 font-normal">({tutor.reviews})</span>
                                        </div>
                                    </div>
                                </div>

                                <p className="text-sm text-slate-300 mb-4 line-clamp-2 min-h-[40px]">{tutor.description}</p>

                                <div className="flex flex-wrap gap-2 mb-6">
                                    {tutor.tags.slice(0, 3).map(tag => (
                                        <span key={tag} className="text-[10px] bg-slate-700 text-slate-300 px-2 py-1 rounded border border-slate-600">{tag}</span>
                                    ))}
                                </div>

                                <div className="mt-auto pt-4 border-t border-slate-700 flex justify-between items-center">
                                    <div>
                                        <p className="text-[10px] text-slate-500 uppercase font-bold">Per Sesi</p>
                                        <p className="text-white font-bold">{tutor.price}</p>
                                    </div>
                                    <button onClick={() => handleBookSession(tutor.name, tutor.initials, tutor.tags[0])} className="bg-cyan-600 hover:bg-cyan-500 text-white px-5 py-2 rounded-lg font-bold text-xs shadow-lg shadow-cyan-500/20 transition transform active:scale-95">
                                        Booking
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        )
    };

    // --- REPLACED: NEW RAMAI FORUM VIEW ---
    const ForumView = () => (
        <div className="h-full flex flex-col bg-slate-950 overflow-hidden">
            <div className="p-8 overflow-y-auto pb-20">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h2 className="text-2xl font-bold text-white">Forum Diskusi</h2>
                        <p className="text-slate-400">Tempat nongkrong anak IT.</p>
                    </div>
                    <button className="bg-cyan-600 hover:bg-cyan-500 text-white px-4 py-2 rounded-lg font-bold flex items-center shadow-lg shadow-cyan-500/20">
                        <MessageCircle className="mr-2 h-4 w-4" /> Buat Post
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Main Feed */}
                    <div className="lg:col-span-3 space-y-4">
                        {/* New Post Notification */}
                        <div className="bg-cyan-900/20 border border-cyan-500/30 text-cyan-400 text-xs py-2 text-center rounded-lg mb-4 cursor-pointer hover:bg-cyan-900/30 transition">
                            Terdapat 5 postingan baru sejak kunjungan terakhirmu. <span className="font-bold underline">Refresh feed.</span>
                        </div>

                        {RICH_FORUM_POSTS.map(post => (
                            <div key={post.id} className="bg-slate-800 p-5 rounded-xl border border-slate-700 hover:border-slate-600 transition cursor-pointer group">
                                <div className="flex items-start gap-4">
                                    <div className="flex flex-col items-center gap-1 min-w-[40px]">
                                        <button className="p-1 hover:bg-slate-700 rounded text-slate-400 hover:text-cyan-400 transition">
                                            <ThumbsUp className="w-5 h-5" />
                                        </button>
                                        <span className="text-sm font-bold text-slate-300">{post.likes}</span>
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-2 flex-wrap">
                                            <span className="w-6 h-6 rounded-full bg-slate-700 flex items-center justify-center text-[10px] font-bold text-slate-300 border border-slate-600">{post.avatar}</span>
                                            <span className="text-xs font-bold text-slate-200 hover:underline">{post.author}</span>
                                            <span className="text-[10px] bg-slate-700 text-slate-400 px-1.5 py-0.5 rounded">{post.role}</span>
                                            <span className="text-xs text-slate-500">• {post.time}</span>
                                            {post.isHot && (
                                                <span className="ml-auto flex items-center gap-1 text-[10px] text-red-400 font-bold bg-red-900/20 px-2 py-0.5 rounded border border-red-500/20">
                                                    <TrendingUp className="w-3 h-3" /> HOT
                                                </span>
                                            )}
                                        </div>
                                        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-400 transition">{post.title}</h3>
                                        <p className="text-sm text-slate-400 line-clamp-2 mb-3">{post.content}</p>
                                        <div className="flex items-center gap-4 text-xs text-slate-500 border-t border-slate-700/50 pt-3">
                                            <div className="flex items-center gap-1.5 hover:text-slate-300 transition">
                                                <MessageCircle className="w-4 h-4" /> {post.comments} Komentar
                                            </div>
                                            <div className="flex items-center gap-1.5">
                                                <Eye className="w-4 h-4" /> {post.viewers} views
                                            </div>
                                            <div className="flex items-center gap-1.5 ml-auto hover:text-slate-300 transition">
                                                <Share2 className="w-4 h-4" /> Share
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Sidebar */}
                    <div className="hidden lg:block space-y-6">
                        <div className="bg-slate-800 rounded-xl border border-slate-700 p-5 sticky top-4">
                            <div className="flex items-center gap-2 mb-4 pb-2 border-b border-slate-700">
                                <Activity className="w-5 h-5 text-cyan-500" />
                                <h3 className="font-bold text-white">Trending Topik</h3>
                            </div>
                            <div className="space-y-3">
                                {TRENDING_TOPICS.map((topic, idx) => (
                                    <div key={idx} className="flex justify-between items-center group cursor-pointer hover:bg-slate-700/50 p-2 rounded transition">
                                        <span className="text-sm text-slate-300 font-medium group-hover:text-cyan-400">{topic}</span>
                                        <span className="text-[10px] text-slate-500 bg-slate-900 px-2 py-0.5 rounded-full">{12 + idx * 3}k posts</span>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-6 pt-4 border-t border-slate-700">
                                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Top Contributors</h4>
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="w-8 h-8 rounded-full bg-yellow-600 flex items-center justify-center text-xs font-bold text-white border border-yellow-400">1</div>
                                    <div><p className="text-xs font-bold text-white">Master_Java</p><p className="text-[10px] text-slate-400">1,540 Reputasi</p></div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-slate-600 flex items-center justify-center text-xs font-bold text-white border border-slate-500">2</div>
                                    <div><p className="text-xs font-bold text-white">React_Fanboy</p><p className="text-[10px] text-slate-400">1,200 Reputasi</p></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

    const PomodoroTimer = () => {
        const [timeLeft, setTimeLeft] = useState(25 * 60);
        const [isActive, setIsActive] = useState(false);
        const [mode, setMode] = useState('focus');

        useEffect(() => {
            let interval = null;
            if (isActive && timeLeft > 0) { interval = setInterval(() => { setTimeLeft(timeLeft => timeLeft - 1); }, 1000); }
            else if (timeLeft === 0) { setIsActive(false); }
            return () => clearInterval(interval);
        }, [isActive, timeLeft]);

        const formatTime = (seconds) => {
            const mins = Math.floor(seconds / 60);
            const secs = seconds % 60;
            return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        };

        const resetTimer = (newMode) => {
            setIsActive(false); setMode(newMode);
            if (newMode === 'focus') setTimeLeft(25 * 60);
            if (newMode === 'shortBreak') setTimeLeft(5 * 60);
            if (newMode === 'longBreak') setTimeLeft(15 * 60);
        };

        return (
            <div className="p-8 flex flex-col items-center justify-center h-full">
                <h2 className="text-3xl font-bold text-white mb-2">Focus Mode</h2>
                <p className="text-slate-400 mb-8">Matikan notifikasi hp, fokus pada satu tugas.</p>
                <div className="bg-slate-800 p-8 rounded-full border-4 border-cyan-500/30 w-80 h-80 flex flex-col items-center justify-center shadow-[0_0_50px_rgba(6,182,212,0.15)] mb-8 relative">
                    <div className="absolute inset-0 rounded-full border-4 border-cyan-500 border-t-transparent animate-spin-slow" style={{ animationDuration: '3s' }}></div>
                    <span className="text-6xl font-mono font-bold text-white relative z-10">{formatTime(timeLeft)}</span>
                    <span className="text-cyan-400 uppercase tracking-widest mt-2 relative z-10">{mode === 'focus' ? 'FOKUS' : 'ISTIRAHAT'}</span>
                </div>
                <div className="flex space-x-4 mb-8">
                    <button onClick={() => setIsActive(!isActive)} className="bg-cyan-500 text-slate-900 px-6 py-3 rounded-xl font-bold flex items-center hover:bg-cyan-400">
                        {isActive ? <Pause className="mr-2" /> : <Play className="mr-2" />} {isActive ? 'Pause' : 'Start'}
                    </button>
                    <button onClick={() => resetTimer(mode)} className="bg-slate-700 text-white px-6 py-3 rounded-xl hover:bg-slate-600"><RefreshCw /></button>
                </div>
                <div className="flex bg-slate-800 p-1 rounded-lg">
                    <button onClick={() => resetTimer('focus')} className={`px-4 py-2 rounded-md text-sm font-medium transition ${mode === 'focus' ? 'bg-slate-700 text-white shadow' : 'text-slate-400'}`}>Pomodoro</button>
                    <button onClick={() => resetTimer('shortBreak')} className={`px-4 py-2 rounded-md text-sm font-medium transition ${mode === 'shortBreak' ? 'bg-slate-700 text-white shadow' : 'text-slate-400'}`}>Short Break</button>
                    <button onClick={() => resetTimer('longBreak')} className={`px-4 py-2 rounded-md text-sm font-medium transition ${mode === 'longBreak' ? 'bg-slate-700 text-white shadow' : 'text-slate-400'}`}>Long Break</button>
                </div>
            </div>
        );
    };

    const VirtualLab = () => (
        <div className="p-8 h-full flex flex-col">
            <div className="flex justify-between items-center mb-6">
                <div><h2 className="text-2xl font-bold text-white">Virtual Lab: SQL Injection</h2><p className="text-slate-400">Modul Praktikum Keamanan Web</p></div>
                <div className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-xs font-bold border border-green-500/30 flex items-center"><span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>Environment Active</div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1">
                <div className="bg-slate-800 rounded-xl border border-slate-700 p-6 overflow-y-auto">
                    <h3 className="font-bold text-cyan-400 mb-4 border-b border-slate-700 pb-2">Instruksi Misi</h3>
                    <p className="text-slate-300 text-sm mb-4">Dalam simulasi ini, Anda bertugas untuk menemukan kerentanan pada input login administrator.</p>
                    <div className="bg-slate-900 p-3 rounded text-xs font-mono text-orange-300 mb-4">Tips: Gunakan ' OR '1'='1</div>
                    <h4 className="font-bold text-white text-sm mb-2">Langkah-langkah:</h4>
                    <ol className="list-decimal list-inside text-slate-400 text-sm space-y-2"><li>Identifikasi form input login.</li><li>Input payload injeksi pada field username.</li><li>Analisis respon server.</li></ol>
                </div>
                <div className="lg:col-span-2 bg-black rounded-xl border border-slate-700 font-mono text-sm flex flex-col shadow-2xl">
                    <div className="bg-slate-800 p-2 flex items-center space-x-2 rounded-t-xl border-b border-slate-700">
                        <div className="w-3 h-3 bg-red-500 rounded-full"></div><div className="w-3 h-3 bg-yellow-500 rounded-full"></div><div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <span className="ml-4 text-xs text-slate-400">root@beres-lab:~</span>
                    </div>
                    <div className="p-4 text-green-400 flex-1 overflow-y-auto">
                        <p className="mb-2">Starting connection to target 192.168.1.55...</p><p className="mb-2">[+] Connection established.</p><p className="mb-2 text-white">Target Service: Apache/2.4.41 (Ubuntu)</p>
                        <p className="mb-4">Enter payload to test vulnerable endpoint:</p>
                        <div className="flex items-center text-white group"><span className="text-blue-400 mr-2">student@beres:~$</span><input type="text" className="bg-transparent border-none focus:ring-0 text-white w-full outline-none" placeholder="Ketik payload di sini..." /></div>
                        <div className="mt-4 opacity-50 text-xs text-slate-500">// Simulator ini interaktif dalam versi full</div>
                    </div>
                </div>
            </div>
        </div>
    );

    // --- Main Render Logic ---

    return (
        <div className="min-h-screen bg-slate-950 font-sans text-slate-200">
            <LoginModal />
            <PremiumModal />

            {view === 'landing' ? (
                <>
                    <Navigation />
                    <HeroSection />
                    <ProblemSolution />
                    <CourseCatalogSection />
                    <TestimonialsSection />
                    <RevenueModel />
                    <FAQSection />
                    <footer className="bg-slate-900 py-8 text-center text-slate-500 text-sm border-t border-slate-800">
                        <p>© 2024 BERES. Solusi Integrasi untuk Binus University.</p>
                    </footer>
                </>
            ) : (
                <div className="flex min-h-screen bg-slate-950">
                    {/* Conditional Sidebar based on Role */}
                    {userRole === 'tutor' ? <TutorSidebar /> : <SidebarStudent />}

                    <main className="flex-1 md:ml-64 relative bg-slate-950">
                        <div className="md:hidden p-4 bg-slate-900 flex justify-between items-center sticky top-0 z-40 border-b border-slate-800">
                            <span className="font-bold text-white">BERES App</span>
                            <button onClick={() => setView('landing')} className="text-xs bg-slate-800 p-2 rounded">Keluar</button>
                        </div>

                        {/* Student Views */}
                        {view === 'dashboard' && <DashboardView />}
                        {view === 'pomodoro' && <PomodoroTimer />}
                        {view === 'lab' && <VirtualLab />}
                        {view === 'tutors' && <TutorMarketView />}
                        {view === 'forum' && <ForumView />}
                        {view === 'ai-study' && <AiStudyView />}

                        {/* Tutor Views */}
                        {view === 'tutor-dashboard' && <TutorDashboardView />}
                        {view === 'manage-services' && <ManageServicesView />}
                        {view === 'booking-requests' && <BookingRequestsView />}
                        {view === 'tutor-analytics' && <TutorAnalyticsView />}

                        {/* Shared Views */}
                        {view === 'session-room' && <SessionRoomView />}
                    </main>
                </div>
            )}
        </div>
    );
};

export default TentangBeres;