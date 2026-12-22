import Quran from './Quran.jsx';
import React, { useState } from 'react';
import {
  Home, BookOpen, Heart, Compass, UserRound,
  Search, Bell, ChevronRight, Sun, Moon,
  BookMarked, Clock, Sparkles
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('Beranda');

  const menu = [
    { name: 'Al-Qur’an', icon: BookOpen },
    { name: 'Dzikir', icon: Heart },
    { name: 'Ibadah', icon: Compass },
    { name: 'Profil', icon: UserRound }
  ];

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon">ن</div>
          <div>
            <h2>Nurul Qur'an</h2>
            <p>Cahaya Al-Qur'an, Panduan Kehidupan.</p>
          </div>
        </div>
        <button className="icon-button"><Bell size={21} /></button>
      </header>

      {activeTab === 'Al-Qur’an' ? (
  <h1 style={{ padding: 30, color: 'red' }}>
    TES AL-QURAN BERHASIL!
  </h1>
) : (
  <main className="content">
        <section className="greeting">
          <p>Assalamu’alaikum 👋</p>
          <h1>Semoga harimu penuh berkah.</h1>
          <span>Selamat datang di Nurul Qur'an</span>
        </section>

        <section className="date-card">
          <div>
            <span className="date-label">KALENDER HIJRIYAH</span>
            <h2>Ramadan • 1448 H</h2>
            <p>Perjalanan ibadah dimulai dari hari ini.</p>
          </div>
          <Moon size={38} />
        </section>

        <section className="prayer-card">
          <div className="section-heading">
            <span><Clock size={17} /> Waktu Shalat</span>
            <ChevronRight size={19} />
          </div>
          <h2>Waktu shalat hari ini</h2>
          <p>Atur lokasi untuk melihat jadwal shalat.</p>
          <button onClick={() => setActiveTab('Ibadah')}>
            Lihat jadwal shalat <ChevronRight size={16} />
          </button>
        </section>

        <div className="section-title">
          <h3>Lanjutkan Membaca</h3>
          <span>Al-Qur'an</span>
        </div>

        <section className="reading-card">
          <div className="reading-icon"><BookOpen size={25} /></div>
          <div className="reading-info">
            <span>Mulai perjalanan tilawah</span>
            <h3>Baca Al-Qur'an</h3>
            <p>114 Surah • 30 Juz</p>
          </div>
          <ChevronRight size={20} />
        </section>

        <div className="section-title">
          <h3>Menu Ibadah</h3>
          <span>Lihat semua</span>
        </div>

        <div className="menu-grid">
          {menu.map(item => {
            const Icon = item.icon;
            return (
              <button
                className="menu-item"
                key={item.name}
                onClick={() => setActiveTab(item.name)}
              >
                <Icon size={25} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </div>

        <section className="verse-card">
          <div><Sparkles size={17} /> AYAT HARI INI</div>
          <h2>فَإِنَّ مَعَ الْعُسْرِ يُسْرًا</h2>
          <p>“Maka sesungguhnya bersama kesulitan ada kemudahan.”</p>
          <span>QS. Al-Insyirah: 5</span>
        </section>
        </main>
)}

      <nav className="bottom-nav">
        {[
          { name: 'Beranda', icon: Home },
          { name: 'Al-Qur’an', icon: BookOpen },
          { name: 'Dzikir', icon: Heart },
          { name: 'Ibadah', icon: Compass },
          { name: 'Profil', icon: UserRound }
        ].map(item => {
          const Icon = item.icon;
          return (
            <button
              key={item.name}
              className={activeTab === item.name ? 'active' : ''}
              onClick={() => setActiveTab(item.name)}
            >
              <Icon size={21} />
              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
