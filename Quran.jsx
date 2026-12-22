
import React, { useEffect, useState } from 'react';
import { Search, ChevronLeft, BookOpen, LoaderCircle } from 'lucide-react';

export default function Quran() {
  const [surahs, setSurahs] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://api.alquran.cloud/v1/surah')
      .then(response => {
        if (!response.ok) throw new Error('Gagal mengambil data');
        return response.json();
      })
      .then(result => setSurahs(result.data))
      .catch(() => alert('Gagal memuat daftar surah. Periksa koneksi internet.'))
      .finally(() => setLoading(false));
  }, []);

  const filtered = surahs.filter(surah =>
    surah.name.toLowerCase().includes(search.toLowerCase()) ||
    surah.englishName.toLowerCase().includes(search.toLowerCase()) ||
    surah.number.toString() === search
  );

  return (
    <div style={{ padding: 20, paddingBottom: 100 }}>
      <h2 style={{ color: '#16845b' }}>Al-Qur'an</h2>
      <p style={{ color: '#89968e', fontSize: 13 }}>
        114 Surah • 30 Juz • 6.236 Ayat
      </p>

      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        background: 'white',
        borderRadius: 12,
        padding: 12,
        margin: '20px 0'
      }}>
        <Search size={19} color="#16845b" />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Cari nama surah..."
          style={{ border: 0, outline: 0, flex: 1, fontSize: 14 }}
        />
      </div>

      {loading ? (
        <p style={{ textAlign: 'center', padding: 30 }}>
          <LoaderCircle className="spin" /> Memuat daftar surah...
        </p>
      ) : filtered.map(surah => (
        <div key={surah.number} style={{
          display: 'flex',
          alignItems: 'center',
          padding: '15px 5px',
          borderBottom: '1px solid #e9eee9',
          gap: 13
        }}>
          <div style={{
            width: 38,
            height: 38,
            display: 'grid',
            placeItems: 'center',
            background: '#e8f4eb',
            color: '#16845b',
            borderRadius: 11,
            fontSize: 12
          }}>
            {surah.number}
          </div>

          <div style={{ flex: 1 }}>
            <strong style={{ fontSize: 14 }}>{surah.englishName}</strong>
            <p style={{ margin: '4px 0 0', fontSize: 11, color: '#89968e' }}>
              {surah.englishNameTranslation} • {surah.numberOfAyahs} Ayat
            </p>
          </div>

          <strong style={{
            fontFamily: 'serif',
            fontSize: 22,
            color: '#16845b'
          }}>
            {surah.name}
          </strong>
        </div>
      ))}

      {!loading && filtered.length === 0 && (
        <p>Surah tidak ditemukan.</p>
      )}
    </div>
  );
}
