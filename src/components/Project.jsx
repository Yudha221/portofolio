import { useState, useEffect } from "react";
import { listProyek, listVideo } from "../data";

const Project = () => {
  const [tab, setTab] = useState("project");
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState("all");

  const categories = [
    { id: "all", name: "Semua" },
    { id: "web", name: "Website" },
    { id: "mobile", name: "Aplikasi Mobile" },
    { id: "ai", name: "AI & Data" },
  ];

  return (
    <div id="proyek" className="mt-20 py-10 relative">
      <h1 className="text-4xl font-bold mb-2 text-center">Project</h1>

      <p className="text-center opacity-50 mb-10">
        Berikut ini beberapa Project yang sudah saya buat.
      </p>

      {/* TAB BUTTON */}
      <div className="flex justify-center gap-4 mb-6">
        <button
          onClick={() => setTab("project")}
          className={`px-6 py-2 rounded-lg cursor-pointer font-semibold transition ${
            tab === "project"
              ? "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-md shadow-violet-500/20"
              : "bg-zinc-800 border border-zinc-700/80 text-zinc-300 hover:bg-zinc-700/80"
          }`}
        >
          Project
        </button>

        <button
          onClick={() => setTab("video")}
          className={`px-6 py-2 rounded-lg cursor-pointer font-semibold transition ${
            tab === "video"
              ? "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-md shadow-violet-500/20"
              : "bg-zinc-800 border border-zinc-700/80 text-zinc-300 hover:bg-zinc-700/80"
          }`}
        >
          Video
        </button>
      </div>

      {/* FILTER KATEGORI (Hanya untuk Project Tab) */}
      {tab === "project" && (
        <div className="flex flex-wrap justify-center gap-2 mb-10 max-w-xl mx-auto px-4">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                filter === cat.id
                  ? "bg-violet-600/20 text-violet-300 border-violet-500/50"
                  : "bg-zinc-900/40 text-zinc-400 border-zinc-800 hover:border-zinc-700 hover:text-zinc-300"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      )}

      {/* CONTENT */}
      {tab === "project" ? (
        <ProjectList filter={filter} onSelectProject={setSelectedProject} />
      ) : (
        <VideoList />
      )}

      {/* Project Detail Drawer */}
      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
};

export default Project;

/* ===================== */
/* LIST PROJECT */
/* ===================== */

const ProjectList = ({ filter, onSelectProject }) => {
  const filteredProjects = listProyek.filter((proyek) => {
    if (filter === "all") return true;
    if (filter === "web") return proyek.kategori === "web" || proyek.kategori === "web-mobile";
    if (filter === "mobile") return proyek.kategori === "mobile" || proyek.kategori === "web-mobile";
    return proyek.kategori === filter;
  });

  return (
    <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">
      {filteredProjects.map((proyek, index) => (
        <div
          key={proyek.id}
          className="p-4 bg-zinc-800/40 backdrop-blur-md border border-zinc-700/50 rounded-xl hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between hover:border-violet-500/30 hover:shadow-[0_10px_30px_rgba(139,92,246,0.1)]"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay={index * 100}
          data-aos-once="true"
        >
          <div>
            <div className="overflow-hidden rounded-lg aspect-video border border-zinc-700/30">
              <img
                src={proyek.gambar}
                alt={proyek.nama}
                className="w-full h-full object-cover hover:scale-105 transition duration-500"
              />
            </div>

            <h1 className="text-2xl font-bold my-4 text-white">{proyek.nama}</h1>

            <p className="text-base/loose mb-4 line-clamp-3 text-zinc-400">{proyek.desk}</p>

            <div className="flex flex-wrap gap-2">
              {proyek.tools.map((tool, index) => (
                <p
                  key={index}
                  className="py-1 px-3 border border-zinc-700/60 bg-zinc-800/40 backdrop-blur-sm rounded-md text-xs font-semibold text-zinc-300"
                >
                  {tool}
                </p>
              ))}
            </div>
          </div>

          <div className="mt-6 text-center">
            <button
              onClick={() => onSelectProject(proyek)}
              className="bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white p-2.5 rounded-lg block w-full hover:bg-violet-600 cursor-pointer font-semibold transition"
            >
              Lihat Project
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

/* ===================== */
/* LIST VIDEO */
/* ===================== */

const VideoList = () => {
  const [playing, setPlaying] = useState(null);

  return (
    <div className="grid lg:grid-cols-2 md:grid-cols-2 grid-cols-1 gap-8">
      {listVideo.map((video) => (
        <div
          key={video.id}
          className="relative rounded-xl overflow-hidden group cursor-pointer bg-zinc-900"
        >
          {playing === video.id ? (
            <video
              controls
              autoPlay
              preload="metadata"
              className="w-full aspect-video"
            >
              <source src={video.video} type="video/mp4" />
            </video>
          ) : (
            <div className="relative" onClick={() => setPlaying(video.id)}>
              {/* Thumbnail */}
              <img
                src={video.thumbnail}
                alt={video.title}
                className="w-full aspect-video object-cover group-hover:scale-105 transition duration-500"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition"></div>

              {/* Play Icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white/90 rounded-full p-4 group-hover:scale-110 transition">
                  <i className="ri-play-fill text-black text-2xl"></i>
                </div>
              </div>

              {/* Title */}
              <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition">
                <h2 className="text-white font-semibold text-lg">
                  {video.title}
                </h2>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

/* ===================== */
/* PROJECT DETAIL DRAWER */
/* ===================== */

const ProjectDrawer = ({ project, onClose }) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (project) {
      const timer = setTimeout(() => setIsOpen(true), 10);
      document.body.style.overflow = "hidden";
      return () => {
        clearTimeout(timer);
        document.body.style.overflow = "";
      };
    } else {
      setIsOpen(false);
      document.body.style.overflow = "";
    }
  }, [project]);

  const handleClose = () => {
    setIsOpen(false);
    setTimeout(() => {
      onClose();
    }, 500); // match transition duration
  };

  if (!project) return null;

  const renderDescription = (text) => {
    if (!text) return null;
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const parts = text.split(urlRegex);
    return parts.map((part, index) => {
      if (part.match(urlRegex)) {
        return (
          <a
            key={index}
            href={part}
            target="_blank"
            rel="noopener noreferrer"
            className="text-violet-400 hover:text-violet-300 underline break-all font-semibold inline-flex items-center gap-1 transition-colors"
          >
            {part} <i className="ri-external-link-line text-xs"></i>
          </a>
        );
      }
      return part;
    });
  };

  const getWebsiteUrl = (text) => {
    if (!text) return null;
    const match = text.match(/https?:\/\/[^\s]+/g);
    return match ? match[0] : null;
  };

  const websiteUrl = getWebsiteUrl(project.ket);

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={handleClose}
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[9998] transition-opacity duration-500 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Drawer */}
      <div
        className={`fixed right-0 top-0 h-full w-full sm:w-[85vw] md:w-[60vw] xl:w-[45vw] bg-[#121214] border-l border-zinc-800 z-[9999] shadow-2xl flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-zinc-800 bg-[#121214]/90 backdrop-blur-md sticky top-0 z-10">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <i className="ri-folder-info-line text-violet-500"></i> Detail Proyek
          </h2>
          <button
            onClick={handleClose}
            className="p-2 text-zinc-400 hover:text-white bg-zinc-800 hover:bg-zinc-700 rounded-full transition flex items-center justify-center cursor-pointer"
            aria-label="Tutup"
          >
            <i className="ri-close-large-line text-lg"></i>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
          {/* Image */}
          <div className="rounded-xl overflow-hidden shadow-lg border border-zinc-800 bg-zinc-950 aspect-video">
            <img
              src={project.gambar}
              alt={project.nama}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Title & Badges */}
          <div className="space-y-4">
            <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
              {project.nama}
            </h1>
            
            {/* Tech Badges */}
            <div className="flex flex-wrap gap-2 pt-1">
              {project.tools.map((tool, index) => (
                <span
                  key={index}
                  className="py-1 px-3.5 border border-violet-500/30 bg-violet-500/10 text-violet-300 rounded-full text-xs font-semibold tracking-wide"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <hr className="border-zinc-800" />

          {/* Detailed Info */}
          <div className="space-y-3">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <i className="ri-file-text-line text-violet-500"></i> Tentang Proyek
            </h3>
            <p className="text-base leading-relaxed text-zinc-300 text-justify whitespace-pre-line bg-zinc-950/40 p-5 rounded-xl border border-zinc-800">
              {renderDescription(project.ket || project.desk)}
            </p>
          </div>

          {/* Action Links */}
          {websiteUrl && (
            <div className="pt-4">
              <a
                href={websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-violet-700 hover:bg-violet-600 text-white font-bold p-3 px-6 rounded-xl transition shadow-lg w-full text-center cursor-pointer"
              >
                Kunjungi Situs Resmi <i className="ri-arrow-right-up-line"></i>
              </a>
            </div>
          )}
        </div>
      </div>
    </>
  );
};
