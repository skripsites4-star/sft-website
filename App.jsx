import React, { useState } from "react";

export default function App() {
  const brand = {
    green: "#0f5a48",
    cream: "#f6f2ea",
    dark: "#0b3f36",
  };

  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingData, setBookingData] = useState({ name: "", phone: "", service: "", date: "" });

  function openBooking(service = "") {
    setBookingData((s) => ({ ...s, service }));
    setBookingOpen(true);
  }

  function submitBooking(e) {
    e.preventDefault();
    alert(`Permintaan janji temu diterima:\nNama: ${bookingData.name}\nLayanan: ${bookingData.service}\nTanggal: ${bookingData.date}`);
    setBookingOpen(false);
  }

  return (
    <div className="min-h-screen bg-white text-gray-800">
      <header className="w-full border-b" style={{ borderColor: "#e9e6e1" }}>
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-md flex items-center justify-center" style={{ backgroundColor: brand.green }}>
              <span className="text-white font-bold">SFT</span>
            </div>
            <div>
              <div className="font-semibold text-lg">SFT Physiotherapy</div>
              <div className="text-xs text-gray-500">Klinik Fisioterapi • Rehabilitasi & Sport</div>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#services" className="hover:underline">Layanan</a>
            <a href="#schedule" className="hover:underline">Jadwal</a>
            <a href="#about" className="hover:underline">Tentang</a>
            <a href="#contact" className="hover:underline">Kontak</a>
            <button onClick={() => openBooking()} className="ml-2 px-4 py-2 rounded-md font-medium" style={{ backgroundColor: brand.green, color: "white" }}>
              Buat Janji
            </button>
          </nav>
        </div>
      </header>

      <section className="max-w-5xl mx-auto px-6 py-14 flex flex-col md:flex-row items-center gap-10">
        <div className="flex-1">
          <h1 className="text-4xl md:text-5xl font-extrabold" style={{ color: brand.dark }}>
            We care. We move. We heal.
          </h1>
          <p className="mt-4 text-gray-700 max-w-xl">
            SFT Physiotherapy membantu pasien kembali bergerak bebas — dari pemulihan cedera olahraga sampai program rehabilitasi jangka panjang. Profesional, ramah, dan berbasis bukti.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <button onClick={() => openBooking("Konsultasi Awal")} className="px-5 py-3 rounded-md font-medium" style={{ backgroundColor: brand.green, color: "white" }}>
              Buat Janji
            </button>
            <a href="#services" className="px-5 py-3 rounded-md border" style={{ borderColor: "#e6e2db" }}>
              Lihat Layanan
            </a>
          </div>

          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm text-gray-600">
            <div>
              <div className="font-semibold">Jam Buka</div>
              <div>Sen–Sab 08:00–17:00</div>
            </div>
            <div>
              <div className="font-semibold">Telepon</div>
              <div>+62 812-3456-7890</div>
            </div>
            <div>
              <div className="font-semibold">Lokasi</div>
              <div>Jl. Contoh No.10, Kota</div>
            </div>
            <div>
              <div className="font-semibold">Website</div>
              <div>www.sftphysiotherapy.com</div>
            </div>
          </div>
        </div>

        <div className="flex-1">
          <div className="w-full rounded-2xl overflow-hidden shadow-lg" style={{ backgroundColor: brand.cream }}>
            <img src="https://images.unsplash.com/photo-1606813902872-38b9f6e4d6d7?auto=format&fit=crop&w=900&q=60" alt="physio" className="w-full h-72 object-cover" />
          </div>
        </div>
      </section>

      <section id="services" className="max-w-5xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold" style={{ color: brand.dark }}>
          Layanan Kami
        </h2>
        <p className="text-gray-600 mt-2 max-w-2xl">Program terstruktur untuk memulihkan fungsi, mengurangi nyeri, dan meningkatkan performa — dikelola oleh fisioterapis bersertifikat.</p>

        <div className="mt-6 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { title: "Terapi Nyeri & Rehabilitasi", desc: "Penanganan nyeri punggung, leher, lutut, dan sendi.", cta: "Pilih" },
            { title: "Kinesio Taping & Manual Therapy", desc: "Teknik manual dan taping untuk dukungan dan pemulihan.", cta: "Pilih" },
            { title: "Program Pemulihan Pasca-Operasi", desc: "Rencana individual setelah operasi ortopedi.", cta: "Pilih" },
            { title: "Latihan Fungsional & Sport", desc: "Program untuk atlet dan pemulihan cedera olahraga.", cta: "Pilih" },
            { title: "Terapi Neurologis", desc: "Pendekatan bagi pasien stroke atau gangguan neurologis.", cta: "Pilih" },
            { title: "Konsultasi & Edukasi", desc: "Sesi edukasi tentang pencegahan cedera dan postur.", cta: "Pilih" },
          ].map((s, i) => (
            <article key={i} className="p-5 rounded-lg border" style={{ borderColor: "#efece7" }}>
              <div className="font-semibold text-lg" style={{ color: brand.green }}>
                {s.title}
              </div>
              <p className="text-gray-600 mt-2">{s.desc}</p>
              <div className="mt-4">
                <button onClick={() => openBooking(s.title)} className="px-4 py-2 rounded-md text-sm" style={{ backgroundColor: brand.green, color: "white" }}>
                  {s.cta}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="schedule" className="max-w-5xl mx-auto px-6 py-12">
        <h3 className="text-2xl font-bold" style={{ color: brand.dark }}>
          Jadwal & Lokasi
        </h3>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-5 rounded-lg border" style={{ borderColor: "#efece7" }}>
            <h4 className="font-semibold">Jam Operasional</h4>
            <table className="mt-3 w-full text-sm text-gray-700">
              <tbody>
                <tr>
                  <td>Senin</td>
                  <td className="text-right">08:00 - 17:00</td>
                </tr>
                <tr>
                  <td>Selasa</td>
                  <td className="text-right">08:00 - 17:00</td>
                </tr>
                <tr>
                  <td>Rabu</td>
                  <td className="text-right">08:00 - 17:00</td>
                </tr>
                <tr>
                  <td>Kamis</td>
                  <td className="text-right">08:00 - 17:00</td>
                </tr>
                <tr>
                  <td>Jumat</td>
                  <td className="text-right">08:00 - 17:00</td>
                </tr>
                <tr>
                  <td>Sabtu</td>
                  <td className="text-right">08:00 - 13:00</td>
                </tr>
                <tr>
                  <td>Minggu</td>
                  <td className="text-right text-gray-500">Libur</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="p-5 rounded-lg border" style={{ borderColor: "#efece7" }}>
            <h4 className="font-semibold">Lokasi</h4>
            <div className="mt-3 text-sm text-gray-700">
              Jl. Contoh No.10, Kecamatan Contoh, Kota — Parkir tersedia. <br />
              <a href="https://maps.google.com" target="_blank" rel="noreferrer" className="underline">
                Lihat di Google Maps
              </a>
            </div>

            <div className="mt-4">
              <img src="https://images.unsplash.com/photo-1557800636-894a64c1696f?auto=format&fit=crop&w=900&q=60" alt="lokasi" className="w-full h-36 object-cover rounded-md" />
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="max-w-5xl mx-auto px-6 py-12">
        <div className="bg-white rounded-lg p-6 border" style={{ borderColor: "#efece7" }}>
          <h3 className="text-2xl font-bold" style={{ color: brand.dark }}>
            Tentang SFT
          </h3>
          <p className="mt-3 text-gray-600">
            SFT Physiotherapy adalah klinik fisioterapi yang berfokus pada rehabilitasi ortopedi, sport, dan pencegahan cedera. Tim kami terdiri dari fisioterapis berlisensi dengan pengalaman klinis dan pendekatan yang personal.
          </p>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold">Visi</h4>
              <p className="text-gray-600 text-sm">Menjadi pusat rehabilitasi terpercaya yang membantu pasien kembali beraktivitas optimal.</p>
            </div>
            <div>
              <h4 className="font-semibold">Misi</h4>
              <ul className="text-gray-600 text-sm list-disc ml-5">
                <li>Memberi perawatan berbasis bukti.</li>
                <li>Mengedukasi pasien untuk pencegahan jangka panjang.</li>
                <li>Menciptakan pengalaman klinis yang aman dan nyaman.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="max-w-5xl mx-auto px-6 py-12">
        <h3 className="text-2xl font-bold" style={{ color: brand.dark }}>
          Hubungi Kami
        </h3>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-5 rounded-lg border" style={{ borderColor: "#efece7" }}>
            <h4 className="font-semibold">Informasi Kontak</h4>
            <p className="text-gray-700 mt-2">
              Telepon: +62 812-3456-7890
              <br />
              Email: info@sftphysiotherapy.com
              <br />
              Website: www.sftphysiotherapy.com
            </p>
            <div className="mt-4">
              <a href="tel:+6281234567890" className="inline-block px-4 py-2 rounded-md" style={{ backgroundColor: brand.green, color: "white" }}>
                Telepon Sekarang
              </a>
            </div>
          </div>

          <div className="p-5 rounded-lg border" style={{ borderColor: "#efece7" }}>
            <h4 className="font-semibold">Form Kontak</h4>
            <form className="mt-3" onSubmit={(e) => { e.preventDefault(); alert('Pesan terkirim (prototype)'); }}>
              <input className="w-full p-3 rounded border" style={{ borderColor: '#efece7' }} placeholder="Nama" />
              <input className="w-full p-3 rounded border mt-3" style={{ borderColor: '#efece7' }} placeholder="Email / Telepon" />
              <textarea className="w-full p-3 rounded border mt-3" style={{ borderColor: '#efece7' }} placeholder="Pesan" rows={4} />
              <div className="mt-3">
                <button type="submit" className="px-4 py-2 rounded-md" style={{ backgroundColor: brand.green, color: 'white' }}>Kirim Pesan</button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <footer className="mt-12 border-t" style={{ borderColor: "#e9e6e1" }}>
        <div className="max-w-5xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between text-sm text-gray-600">
          <div>© {new Date().getFullYear()} SFT Physiotherapy • Semua hak dilindungi.</div>
          <div className="mt-3 md:mt-0">Alamat: Jl. Contoh No.10 • Telepon: +62 812-3456-7890</div>
        </div>
      </footer>

      {bookingOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-lg w-11/12 max-w-lg p-6">
            <h4 className="text-xl font-semibold">Buat Janji</h4>
            <form onSubmit={submitBooking} className="mt-4 space-y-3">
              <input required value={bookingData.name} onChange={(e) => setBookingData((d) => ({ ...d, name: e.target.value }))} placeholder="Nama lengkap" className="w-full p-3 rounded border" style={{ borderColor: '#efece7' }} />
              <input required value={bookingData.phone} onChange={(e) => setBookingData((d) => ({ ...d, phone: e.target.value }))} placeholder="Telepon / WhatsApp" className="w-full p-3 rounded border" style={{ borderColor: '#efece7' }} />
              <input value={bookingData.service} onChange={(e) => setBookingData((d) => ({ ...d, service: e.target.value }))} placeholder="Layanan (contoh: Konsultasi Awal)" className="w-full p-3 rounded border" style={{ borderColor: '#efece7' }} />
              <input required value={bookingData.date} onChange={(e) => setBookingData((d) => ({ ...d, date: e.target.value }))} type="date" className="w-full p-3 rounded border" style={{ borderColor: '#efece7' }} />

              <div className="flex items-center justify-end gap-3 mt-2">
                <button type="button" onClick={() => setBookingOpen(false)} className="px-4 py-2 rounded-md border">Batal</button>
                <button type="submit" className="px-4 py-2 rounded-md" style={{ backgroundColor: brand.green, color: 'white' }}>Kirim</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
