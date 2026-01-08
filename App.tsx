import React, { useState, useEffect, useRef } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './components/Home';
import AdaptiveTest from './components/AdaptiveTest';
import MockTests from './components/MockTests';
import CareerPath from './components/CareerPath';
import Events from './components/Events';
import Community from './components/Community';
import Profile from './components/Profile';
import Library from './components/Library';
import { VideoRecommendation, Question } from './types';
import { geminiService } from './services/geminiService';
import { STATIC_QUESTION_DB } from './constants';

const TOPICS = [
  "Advanced Identities",
  "Inverse Trigonometric Functions",
  "Trigonometry in Calculus",
  "Law of Sines & Cosines",
  "Complex Numbers & Trig",
  "Vectors & Trig Geometry"
];

const OwlLogo: React.FC<{ size?: string }> = ({ size = "w-10 h-10" }) => (
  <div className={`${size} bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center relative overflow-hidden shadow-lg border-2 border-white/20`}>
    <svg viewBox="0 0 100 100" className="w-4/5 h-4/5">
      <path d="M20 30 L35 20 L40 30 Z" fill="white" opacity="0.4" />
      <path d="M80 30 L65 20 L60 30 Z" fill="white" opacity="0.4" />
      <circle cx="35" cy="45" r="12" fill="white" />
      <circle cx="65" cy="45" r="12" fill="white" />
      <circle cx="35" cy="45" r="5" fill="#1e1b4b" />
      <circle cx="65" cy="45" r="5" fill="#1e1b4b" />
      <path d="M45 55 L55 55 L50 68 Z" fill="#fbbf24" />
      <path d="M30 85 Q50 75 70 85" fill="none" stroke="white" strokeWidth="3" opacity="0.3" strokeLinecap="round" />
    </svg>
  </div>
);

const Navbar: React.FC<{ xp: number; miningStatus: number }> = ({ xp, miningStatus }) => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center py-4 gap-4">
          <Link to="/" className="flex items-center space-x-3 shrink-0 group">
            <OwlLogo />
            <span className="text-2xl font-black text-slate-800 tracking-tight group-hover:text-indigo-600 transition-colors">EduEqual</span>
          </Link>
          
          <div className="flex-1 flex overflow-x-auto no-scrollbar py-1 gap-8 font-bold text-slate-500 text-sm justify-center">
            <Link to="/" className={`whitespace-nowrap hover:text-indigo-600 transition-all ${isActive('/') ? 'text-indigo-600 border-b-2 border-indigo-600' : ''}`}>หน้าหลัก</Link>
            <Link to="/library" className={`relative whitespace-nowrap hover:text-indigo-600 transition-all ${isActive('/library') ? 'text-indigo-600 border-b-2 border-indigo-600' : ''}`}>
              คลังความรู้
              {miningStatus < 100 && (
                <span className="absolute -top-1 -right-4 w-2 h-2 bg-indigo-600 rounded-full animate-ping"></span>
              )}
            </Link>
            <Link to="/adaptive" className={`whitespace-nowrap hover:text-indigo-600 transition-all ${isActive('/adaptive') ? 'text-indigo-600 border-b-2 border-indigo-600' : ''}`}>Adaptive Test</Link>
            <Link to="/mocktest" className={`whitespace-nowrap hover:text-indigo-600 transition-all ${isActive('/mocktest') ? 'text-indigo-600 border-b-2 border-indigo-600' : ''}`}>Mock Exam</Link>
            <Link to="/career" className={`whitespace-nowrap hover:text-indigo-600 transition-all ${isActive('/career') ? 'text-indigo-600 border-b-2 border-indigo-600' : ''}`}>Career</Link>
          </div>

          <Link to="/profile" className="flex items-center gap-4 shrink-0 hover:opacity-80 transition">
            <div className="text-right hidden sm:block">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">XP: {xp.toLocaleString()}</p>
              <p className="font-black text-indigo-600 text-sm">Somchai.S</p>
            </div>
            <div className="w-11 h-11 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 font-black border-2 border-indigo-100 shadow-sm relative">
               S
               <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white"></div>
            </div>
          </Link>
        </div>
      </div>
    </nav>
  );
};

const App: React.FC = () => {
  const [xp, setXp] = useState<number>(0);
  const [level, setLevel] = useState<number>(1);
  const [theta, setTheta] = useState<number>(0);
  const [recs, setRecs] = useState<VideoRecommendation[]>([]);
  const [weaknesses, setWeaknesses] = useState<string[]>([]);
  const [summary, setSummary] = useState<string>('');
  const [vaultCount, setVaultCount] = useState<number>(0);
  const isMiningRef = useRef(false);

  useEffect(() => {
    setXp(parseInt(localStorage.getItem('userXP') || '0'));
    setLevel(parseInt(localStorage.getItem('userLevel') || '1'));
    setTheta(parseFloat(localStorage.getItem('userTheta') || '0'));
    setRecs(JSON.parse(localStorage.getItem('userRecs') || '[]'));
    setWeaknesses(JSON.parse(localStorage.getItem('userWeaknesses') || '[]'));
    setSummary(localStorage.getItem('userSummary') || '');
    
    let currentVault: Question[] = JSON.parse(localStorage.getItem('personal_vault') || '[]');
    if (currentVault.length === 0) {
      currentVault = [...STATIC_QUESTION_DB];
      localStorage.setItem('personal_vault', JSON.stringify(currentVault));
    }
    setVaultCount(currentVault.length);
  }, []);

  useEffect(() => {
    const backgroundMining = async () => {
      if (isMiningRef.current) return;
      
      const target = 1000;
      let currentVault: Question[] = JSON.parse(localStorage.getItem('personal_vault') || '[]');
      
      if (currentVault.length >= target) {
        setVaultCount(currentVault.length);
        return;
      }

      isMiningRef.current = true;
      while (currentVault.length < target) {
        const topic = TOPICS[Math.floor(Math.random() * TOPICS.length)];
        const batch = await geminiService.mineBatchQuestions(topic, 15);
        
        if (batch && batch.length > 0) {
          const existingLatex = new Set(currentVault.map(q => q.latex));
          const newUniqueBatch = batch.filter(q => !existingLatex.has(q.latex));
          
          currentVault = [...currentVault, ...newUniqueBatch];
          localStorage.setItem('personal_vault', JSON.stringify(currentVault));
          setVaultCount(currentVault.length);
        }
        await new Promise(r => setTimeout(r, 4000));
      }
      isMiningRef.current = false;
    };

    const miningTimer = setTimeout(backgroundMining, 3000);
    return () => clearTimeout(miningTimer);
  }, []);

  const handleTestFinish = (xpGained: number, finalTheta: number, newRecs: VideoRecommendation[], newWeak: string[], newSummary: string) => {
    const nextXp = xp + xpGained;
    const finalLevel = Math.max(1, Math.min(5, Math.floor(finalTheta + 3)));
    
    setXp(nextXp);
    setLevel(finalLevel);
    setTheta(finalTheta);
    setRecs(newRecs);
    setWeaknesses(newWeak);
    setSummary(newSummary);

    localStorage.setItem('userXP', nextXp.toString());
    localStorage.setItem('userLevel', finalLevel.toString());
    localStorage.setItem('userTheta', finalTheta.toString());
    localStorage.setItem('userRecs', JSON.stringify(newRecs));
    localStorage.setItem('userWeaknesses', JSON.stringify(newWeak));
    localStorage.setItem('userSummary', newSummary);
  };

  const miningStatusPercentage = Math.min((vaultCount / 1000) * 100, 100);

  return (
    <HashRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar xp={xp} miningStatus={miningStatusPercentage} />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/library" element={<Library />} />
            <Route path="/adaptive" element={<AdaptiveTest onFinish={handleTestFinish} initialTheta={theta} />} />
            <Route path="/mocktest" element={<MockTests />} />
            <Route path="/career" element={<CareerPath />} />
            <Route path="/events" element={<Events />} />
            <Route path="/community" element={<Community />} />
            <Route path="/profile" element={<Profile xp={xp} level={level} recommendations={recs} weaknesses={weaknesses} summary={summary} />} />
          </Routes>
        </main>
        <footer className="bg-white border-t py-10 text-center text-slate-400 text-xs font-medium">
          <div className="flex justify-center mb-4"><OwlLogo size="w-8 h-8 opacity-50 grayscale" /></div>
          © 2024 EduEqual - Empowering Every Learner with AI Wisdom
          {miningStatusPercentage < 100 && (
             <div className="mt-4 text-[9px] uppercase tracking-widest text-indigo-400">
               Background Knowledge Syncing: {miningStatusPercentage.toFixed(1)}%
             </div>
          )}
        </footer>
      </div>
    </HashRouter>
  );
};

export default App;