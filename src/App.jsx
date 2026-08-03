import { useState, useEffect } from "react";
import DataImage from "./data";
import { listTools, listExperience } from "./data";
import Project from "./components/Project";

// Komponen Typewriter Mandiri
const Typewriter = ({ words, speed = 100, delay = 2500 }) => {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const currentWord = words[wordIndex];

    if (isDeleting) {
      timer = setTimeout(() => {
        setText(currentWord.substring(0, text.length - 1));
      }, speed / 2);
    } else {
      timer = setTimeout(() => {
        setText(currentWord.substring(0, text.length + 1));
      }, speed);
    }

    if (!isDeleting && text === currentWord) {
      timer = setTimeout(() => setIsDeleting(true), delay);
    } else if (isDeleting && text === "") {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
    }

    return () => clearTimeout(timer);
  }, [text, isDeleting, wordIndex, words, speed, delay]);

  return (
    <span className="border-r-2 border-violet-500 pr-1 animate-pulse-fast">
      {text}
    </span>
  );
};

function App() {
  return (
    <>
      {/* Ambient Glow Orbs di Background */}
      <div className="fixed top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-violet-600/10 blur-[120px] pointer-events-none z-[-1] animate-pulse-slow"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-indigo-600/10 blur-[130px] pointer-events-none z-[-1] animate-pulse-slow"></div>
      <div className="fixed top-[40%] right-[10%] w-[400px] h-[400px] rounded-full bg-fuchsia-600/5 blur-[100px] pointer-events-none z-[-1]"></div>

      {/* HERO */}
      <div className="hero grid md:grid-cols-2 items-center pt-10 xl:gap-0 gap-6 grid-cols-1">
        <div className="animate__animated animate__fadeInUp animate__delay-3s">
          <div className="flex items-center gap-3 mb-6 bg-zinc-800/40 backdrop-blur-md border border-zinc-700/50 w-fit p-4 rounded-2xl">
            <img
              src={DataImage.HeroImage}
              alt="Hero Image"
              className="w-10 rounded-md"
              loading="lazy"
            />
            <q>kode yang indah lahir dari ketekunan.😊</q>
          </div>

          <h1 className="text-5xl/tight font-bold mb-3">
            Hi, Saya <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-indigo-400 bg-clip-text text-transparent">Yudha Ghilang</span>
          </h1>
          <h2 className="text-2xl font-semibold mb-6 text-zinc-300 h-8">
            <Typewriter 
              words={["Front-End Developer", "Web Developer", "Mobile Developer", "UI/UX Designer"]} 
              speed={200}
              delay={2000}
            />
          </h2>

          <p className="text-base/loose mb-6 opacity-50">
            Saya mempunyai ketertarikan dalam bidang Programming, terutama pada
            pembuatan Website dan Mobile app, ketertarikan ini sudah berlangsung
            lebih dari 4 Tahun untuk semua bidang.
          </p>

          <div className="flex items-center sm:gap-4 gap-2">
            <a
              href="/CV_Yudha Ghilang Rohmansyah_2026 update.pdf"
              className="bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white font-semibold p-4 rounded-2xl shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_25px_rgba(139,92,246,0.5)] transition-all duration-300"
            >
              Download CV <i className="ri-download-line ri-lg"></i>
            </a>

            <a
              href="#proyek"
              className="bg-zinc-800/80 hover:bg-zinc-700/80 border border-zinc-700 hover:border-zinc-500 backdrop-blur-sm p-4 rounded-2xl transition-all duration-300"
            >
              Lihat Project <i className="ri-arrow-down-line ri-lg"></i>
            </a>
          </div>
        </div>

        <img
          src={DataImage.HeroImage}
          alt="Hero Image"
          className="w-[500px] md:ml-auto animate__animated animate__fadeInUp animate__delay-4s hover:-translate-y-2 transition-transform duration-500"
          loading="lazy"
        />
      </div>

      {/* Tentang */}
      <div className="tentang mt-32 py-10" id="tentang">
        <div
          className="xl:w-2/3 lg:w-3/4 w-full mx-auto p-7 bg-zinc-800/40 backdrop-blur-md border border-zinc-700/50 rounded-lg"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-once="true"
        >
          <img
            src={DataImage.HeroImage}
            alt="Image"
            className="w-12 rounded-md mb-10 sm:hidden"
            loading="lazy"
          />
          <p className="text-base/loose mb-10 text-justify">
            Hi, perkenalkan saya Yudha Ghilang Rohmansyah, seorang Front-End
            Developer, Web Developer, Mobile Developer, dan UI/UX Designer. Saya
            percaya bahwa desain dan fungsionalitas harus berjalan beriringan,
            sehingga setiap proyek yang saya kembangkan tidak hanya terlihat
            menarik, tetapi juga memberikan pengalaman pengguna yang optimal.
          </p>
          <div className="flex items-center justify-between">
            <img
              src={DataImage.HeroImage}
              alt="Image"
              className="w-12 rounded-md sm:block hidden"
              loading="lazy"
            />
            <div className="flex items-center gap-6">
              <div>
                <h1 className="text-4xl mb-1 font-bold">
                  10<span className="text-violet-500">+</span>
                </h1>
                <p className="text-sm opacity-70">Project Selesai</p>
              </div>
              <div>
                <h1 className="text-4xl mb-1 font-bold">
                  1<span className="text-violet-500">+</span>
                </h1>
                <p className="text-sm opacity-70">Tahun Pengalaman</p>
              </div>
            </div>
          </div>
        </div>

        {/* EXPERIENCE */}
        <div className="experience mt-32 py-10" id="experience">
          <h1
            className="text-4xl font-bold mb-2 text-center"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-once="true"
          >
            Work Experience
          </h1>

          <p
            className="text-center opacity-50 mb-14"
            data-aos="fade-up"
            data-aos-delay="200"
            data-aos-once="true"
          >
            My Path as a Developer
          </p>

          <div className="grid md:grid-cols-2 grid-cols-1 gap-8">
            {listExperience.map((exp) => (
              <div
                key={exp.id}
                className="bg-zinc-800/40 backdrop-blur-md border border-zinc-700/50 p-6 rounded-xl hover:border-violet-500/50 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(139,92,246,0.15)] transition-all duration-300"
                data-aos="fade-up"
                data-aos-delay="300"
                data-aos-once="true"
              >
                <div className="flex items-start gap-4">
                  {exp.gambar && (
                    <div className="bg-zinc-700/50 p-3 rounded-xl transition">
                      <img
                        src={exp.gambar}
                        alt={exp.tempat}
                        className="w-10 h-10 object-contain"
                      />
                    </div>
                  )}

                  <div className="flex-1">
                    <h2 className="text-xl font-semibold">{exp.posisi}</h2>
                    <p className="text-violet-400 text-sm">{exp.tempat}</p>
                    <p className="text-xs opacity-50 mb-3">{exp.tahun}</p>
                    <p className="text-sm leading-relaxed opacity-80 text-justify">
                      {exp.desk}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* TOOLS */}
        <div className="tools mt-32">
          <h1
            className="text-4xl/snug font-bold mb-4 "
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-once="true"
          >
            Tools yang dipakai
          </h1>
          <p
            className="xl:w-2/5 lg:w-2/4 md:w-2/3 sm:w-3/4 w-full text-base/loose opacity-50"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="300"
            data-aos-once="true"
          >
            Berikut ini beberapa tools yang bisa saya pakai untuk pembuatan
            Website ataupun Design
          </p>
          <div
            className="relative w-full overflow-hidden mt-14 py-4"
            data-aos="fade-up"
            data-aos-duration="1200"
            data-aos-delay="600"
            data-aos-once="true"
          >
            <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-zinc-900 to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-zinc-900 to-transparent z-10 pointer-events-none" />

            <div className="animate-marquee flex gap-4">
              {listTools.map((tool) => (
                <div
                  className="flex items-center gap-3 p-3 border border-zinc-700/50 rounded-xl bg-zinc-800/20 backdrop-blur-sm hover:bg-zinc-800/80 hover:border-violet-500/50 min-w-[240px] transition-all duration-300 group select-none"
                  key={`tool-1-${tool.id}`}
                >
                  <img
                    src={tool.gambar}
                    alt={tool.nama}
                    className="w-12 h-12 bg-zinc-800 p-1 rounded-lg group-hover:bg-zinc-900 object-contain"
                  />
                  <div>
                    <h4 className="font-bold text-sm text-white">{tool.nama}</h4>
                    <p className="opacity-50 text-xs">{tool.ket}</p>
                  </div>
                </div>
              ))}
              {listTools.map((tool) => (
                <div
                  className="flex items-center gap-3 p-3 border border-zinc-700/50 rounded-xl bg-zinc-800/20 backdrop-blur-sm hover:bg-zinc-800/80 hover:border-violet-500/50 min-w-[240px] transition-all duration-300 group select-none"
                  key={`tool-2-${tool.id}`}
                >
                  <img
                    src={tool.gambar}
                    alt={tool.nama}
                    className="w-12 h-12 bg-zinc-800 p-1 rounded-lg group-hover:bg-zinc-900 object-contain"
                  />
                  <div>
                    <h4 className="font-bold text-sm text-white">{tool.nama}</h4>
                    <p className="opacity-50 text-xs">{tool.ket}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Project />

      {/* kontak */}
      <div className="kontak mt-22 sm:p-10 p-0 relative" id="kontak">
        <h1
          className="text-4xl mb-2 font-bold text-center"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-once="true"
        >
          Kontak
        </h1>
        <p
          className="text-base/loose text-center mb-8 opacity-50"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay="300"
          data-aos-once="true"
        >
          Mari terhubung dengan saya
        </p>

        <form
          action="https://formsubmit.co/lagimana330@gmail.com"
          method="POST"
          className="bg-zinc-800/40 backdrop-blur-md border border-zinc-700/50 p-10 sm:w-fit w-full mx-auto rounded-xl relative"
          autoComplete="off"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay="500"
          data-aos-once="true"
        >
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="font-semibold text-sm text-zinc-300">Nama Lengkap</label>
              <input
                type="text"
                name="nama"
                placeholder="Masukkan Nama..."
                className="border border-zinc-700/80 bg-zinc-900/60 p-3 rounded-lg text-white focus:outline-none focus:border-violet-500/50 transition-colors"
                required
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="font-semibold text-sm text-zinc-300">Email</label>
              <input
                type="email"
                name="email"
                placeholder="Masukkan Email..."
                className="border border-zinc-700/80 bg-zinc-900/60 p-3 rounded-lg text-white focus:outline-none focus:border-violet-500/50 transition-colors"
                required
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="pesan" className="font-semibold text-sm text-zinc-300">
                Pesan
              </label>
              <textarea
                name="pesan"
                id="pesan"
                cols="45"
                rows="6"
                className="border border-zinc-700/80 bg-zinc-900/60 p-3 rounded-lg text-white focus:outline-none focus:border-violet-500/50 transition-colors resize-none"
                placeholder="Pesan..."
                required
              ></textarea>
            </div>
            <div className="text-center pt-2">
              <button
                type="submit"
                className="bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white font-bold p-3.5 rounded-xl w-full cursor-pointer transition-all duration-300 shadow-md"
              >
                Kirim Pesan
              </button>
            </div>
          </div>
        </form>
      </div>
    </>
  );
}

export default App;
