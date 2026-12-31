import { useState, useEffect } from "react";
import DataImage from "./data";
// import TechnicalStack from "./components/TechnicalStack";
import Project from "./components/Project";
import Timeline from "./components/Timeline";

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
              alt="Yudha Ghilang Rohmansyah"
              className="w-10 rounded-md"
              loading="lazy"
            />
            <q>Beautiful code comes from persistence. &#x1F60A;</q>
          </div>

          <h1 className="text-5xl/tight font-bold mb-3">
            Hi, I'm <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-indigo-400 bg-clip-text text-transparent">Yudha Ghilang</span>
          </h1>
          <h2 className="text-2xl font-semibold mb-6 text-zinc-300 h-8">
            <Typewriter 
              words={["Front-End Developer", "Web Developer", "Mobile Developer", "UI/UX Designer"]} 
              speed={200}
              delay={2000}
            />
          </h2>

          <p className="text-base/loose mb-6 opacity-50" lang="en">
            I currently work as a Frontend Developer at{" "}
            <strong className="font-semibold">Weekend Inc.</strong> My experience
            spans full-stack web development and mobile applications. During my
            internship at PT Kereta Cepat Indonesia
            China (KCIC), I designed interfaces in Figma, built internal tools
            with Next.js and Flutter, and integrated APIs using Bun and ElysiaJS.
            I also worked with other teams to test features, fix bugs, and
            maintain applications.
          </p>

          <div className="flex items-center sm:gap-4 gap-2">
            <a
              href="/CV_Yudha Ghilang Rohmansyah_2027 update.pdf"
              className="bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white font-semibold p-4 rounded-2xl shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_25px_rgba(139,92,246,0.5)] transition-all duration-300"
            >
              Download CV <i className="ri-download-line ri-lg"></i>
            </a>

            <a
              href="#proyek"
              className="bg-zinc-800/80 hover:bg-zinc-700/80 border border-zinc-700 hover:border-zinc-500 backdrop-blur-sm p-4 rounded-2xl transition-all duration-300"
            >
              View Projects <i className="ri-arrow-down-line ri-lg"></i>
            </a>
          </div>
        </div>

        <img
          src={DataImage.HeroImage}
          alt="Yudha Ghilang Rohmansyah"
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
            alt="Yudha Ghilang Rohmansyah"
            className="w-12 rounded-md mb-10 sm:hidden"
            loading="lazy"
          />
          <p className="text-base/loose mb-10 text-justify">
            I'm Yudha Ghilang Rohmansyah, a frontend developer with experience
            in web development, mobile apps, and UI/UX design. I bring design
            and functionality together to build interfaces that look good and
            make everyday tasks easier.
          </p>
          <div className="flex items-center justify-between">
            <img
              src={DataImage.HeroImage}
              alt="Yudha Ghilang Rohmansyah"
              className="w-12 rounded-md sm:block hidden"
              loading="lazy"
            />
            <div className="flex items-center gap-6">
              <div>
                <h1 className="text-4xl mb-1 font-bold">
                  10<span className="text-violet-500">+</span>
                </h1>
                <p className="text-sm opacity-70">Completed Projects</p>
              </div>
              <div>
                <h1 className="text-4xl mb-1 font-bold">
                  1<span className="text-violet-500">+</span>
                </h1>
                <p className="text-sm opacity-70">Years of Experience</p>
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

          <Timeline />
        </div>

        {/* <TechnicalStack /> */}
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
          Contact
        </h1>
        <p
          className="text-base/loose text-center mb-8 opacity-50"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay="300"
          data-aos-once="true"
        >
          Let's connect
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
              <label className="font-semibold text-sm text-zinc-300">Full Name</label>
              <input
                type="text"
                name="nama"
                placeholder="Enter your name..."
                className="border border-zinc-700/80 bg-zinc-900/60 p-3 rounded-lg text-white focus:outline-none focus:border-violet-500/50 transition-colors"
                required
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="font-semibold text-sm text-zinc-300">Email</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email..."
                className="border border-zinc-700/80 bg-zinc-900/60 p-3 rounded-lg text-white focus:outline-none focus:border-violet-500/50 transition-colors"
                required
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="pesan" className="font-semibold text-sm text-zinc-300">
                Message
              </label>
              <textarea
                name="pesan"
                id="pesan"
                cols="45"
                rows="6"
                className="border border-zinc-700/80 bg-zinc-900/60 p-3 rounded-lg text-white focus:outline-none focus:border-violet-500/50 transition-colors resize-none"
                placeholder="Write your message..."
                required
              ></textarea>
            </div>
            <div className="text-center pt-2">
              <button
                type="submit"
                className="bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white font-bold p-3.5 rounded-xl w-full cursor-pointer transition-all duration-300 shadow-md"
              >
                Send Message
              </button>
            </div>
          </div>
        </form>
      </div>
    </>
  );
}

export default App;
