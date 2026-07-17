import { useState, useEffect } from "react";

const GREETINGS = [
  { text: "Halo", lang: "Indonesian" },
  { text: "Hello", lang: "English" },
  { text: "Bonjour", lang: "French" },
  { text: "Hola", lang: "Spanish" },
  { text: "こんにちは", lang: "Japanese" },
  { text: "Ciao", lang: "Italian" },
  { text: "안녕하세요", lang: "Korean" },
  { text: "你好", lang: "Chinese" },
  { text: "Hallo", lang: "German" },
  { text: "مرحباً", lang: "Arabic" }
];

const PreLoader = () => {
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [slideUp, setSlideUp] = useState(false);

  useEffect(() => {
    if (index < GREETINGS.length - 1) {
      const timer = setTimeout(() => {
        setIndex((prev) => prev + 1);
      }, 220); // Kecepatan perpindahan setiap sapaan (220ms)
      return () => clearTimeout(timer);
    } else {
      // Ketika sudah sampai di sapaan terakhir, beri jeda sedikit lalu mulai transisi slide-up
      const exitTimer = setTimeout(() => {
        setSlideUp(true);
        // Hapus elemen setelah animasi slide-up selesai (durasi transisi 800ms)
        const removeTimer = setTimeout(() => {
          setLoading(false);
        }, 800);
        return () => clearTimeout(removeTimer);
      }, 600);
      return () => clearTimeout(exitTimer);
    }
  }, [index]);

  if (!loading) return null;

  return (
    <div
      className={`fixed inset-0 w-screen h-screen bg-[#0a0a0a] z-[9999] flex items-center justify-center transition-transform duration-[800ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
        slideUp ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="flex flex-col items-center gap-3 text-center">
        {/* Kontainer Teks Sapaan */}
        <div className="flex items-center gap-3 select-none">
          <span className="w-2.5 h-2.5 rounded-full bg-violet-500 animate-ping"></span>
          <h1 className="text-4xl sm:text-6xl font-bold text-white tracking-wide transition-all duration-150 ease-out">
            {GREETINGS[index].text}
          </h1>
        </div>
        {/* Informasi Bahasa */}
        <span className="text-[10px] sm:text-xs text-zinc-500 tracking-[0.2em] uppercase select-none transition-all duration-150">
          {GREETINGS[index].lang}
        </span>
      </div>
    </div>
  );
};

export default PreLoader;

