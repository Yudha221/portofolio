import { useState, useEffect, useRef } from "react";
import { listExperience } from "../data";
import AOS from "aos";

const Timeline = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [lineStyle, setLineStyle] = useState({ top: "40px", bottom: "40px" });
  const containerRef = useRef(null);

  useEffect(() => {
    const updateLineDimensions = () => {
      if (!containerRef.current) return;
      const items = containerRef.current.querySelectorAll(".timeline-item");
      if (items.length === 0) return;

      const containerRect = containerRef.current.getBoundingClientRect();
      const firstItemRect = items[0].getBoundingClientRect();
      const lastItemRect = items[items.length - 1].getBoundingClientRect();

      // Calculate center of first dot relative to container top (wrapper top-6 + half of h-8 = 40px)
      const firstDotCenterOffset = (firstItemRect.top - containerRect.top) + 40;
      // Calculate center of last dot relative to container top
      const lastDotCenterOffset = (lastItemRect.top - containerRect.top) + 40;

      setLineStyle({
        top: `${firstDotCenterOffset}px`,
        bottom: `${containerRect.height - lastDotCenterOffset}px`
      });
    };

    const handleScroll = () => {
      if (!containerRef.current) return;
      const viewportHeight = window.innerHeight;
      const triggerPoint = viewportHeight * 0.55; // 55% from viewport top

      const items = containerRef.current.querySelectorAll(".timeline-item");
      if (items.length === 0) return;

      // Get dot centers relative to viewport
      const firstDotY = items[0].getBoundingClientRect().top + 40;
      const lastDotY = items[items.length - 1].getBoundingClientRect().top + 40;

      // Calculate scroll progress percentage between first and last dot centers
      let progress = 0;
      if (triggerPoint > firstDotY) {
        const totalDistance = lastDotY - firstDotY;
        if (totalDistance > 0) {
          progress = (triggerPoint - firstDotY) / totalDistance;
          progress = Math.max(0, Math.min(1, progress));
        } else {
          progress = 1;
        }
      }
      setScrollProgress(progress * 100);

      // Determine the active item (last item that has passed the trigger point)
      let currentActive = -1;
      items.forEach((item, idx) => {
        const dotY = item.getBoundingClientRect().top + 40;
        if (dotY <= triggerPoint) {
          currentActive = idx;
        }
      });
      setActiveIndex(currentActive);
    };

    // ResizeObserver tracks size changes of the container (resize, content edits, image loads)
    const resizeObserver = new ResizeObserver(() => {
      updateLineDimensions();
      handleScroll();
      AOS.refresh(); // Refresh AOS coordinates when card heights change!
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    
    // Initial calculation trigger
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <div ref={containerRef} className="relative w-full py-10 mt-10">
      {/* Background Vertical Line */}
      <div 
        className="absolute left-6 md:left-1/2 -translate-x-1/2 w-1 bg-zinc-800/80 rounded-full pointer-events-none"
        style={{ top: lineStyle.top, bottom: lineStyle.bottom }}
      >
        {/* Active Progress Line */}
        <div 
          className="w-full bg-gradient-to-b from-violet-500 via-fuchsia-500 to-indigo-500 rounded-full origin-top transition-all duration-150 ease-out" 
          style={{ height: `${scrollProgress}%` }}
        />
      </div>

      <div className="relative flex flex-col gap-16 md:gap-24">
        {listExperience.map((exp, index) => {
          const isEven = index % 2 === 0;
          const isActive = index <= activeIndex;
          const isCurrent = index === activeIndex;

          // Split company and work type if pipe exists
          const tempatParts = exp.tempat.split("|");
          const company = tempatParts[0]?.trim();
          const jobType = tempatParts[1]?.trim();

          return (
            <div
              key={exp.id}
              data-index={index}
              className={`timeline-item relative flex flex-col md:flex-row items-stretch w-full ${
                isEven ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Desktop Spacer */}
              <div className="hidden md:block w-1/2" />

              {/* Timeline Dot Indicator Wrapper (Centered and Non-shifting) */}
              <div className="absolute top-6 left-6 md:left-1/2 -translate-x-1/2 z-20 w-8 h-8 flex items-center justify-center pointer-events-none">
                <div
                  className={`rounded-full transition-all duration-500 ${
                    isActive
                      ? "w-5 h-5 bg-gradient-to-r from-violet-500 to-fuchsia-500 ring-4 ring-violet-500/30 shadow-[0_0_15px_rgba(139,92,246,0.6)]"
                      : "w-3 h-3 bg-zinc-900 border-2 border-zinc-600"
                  }`}
                />
                {isCurrent && (
                  <span className="absolute inline-flex h-5 w-5 rounded-full bg-violet-400 opacity-75 animate-ping" />
                )}
              </div>

              {/* Experience Card */}
              <div className={`w-full md:w-1/2 pl-16 ${
                isEven ? "md:pl-0 md:pr-12" : "md:pr-0 md:pl-12"
              }`}>
                <div
                  className="bg-zinc-800/15 backdrop-blur-md border border-zinc-800 hover:border-violet-500/50 p-6 rounded-2xl shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_35px_rgba(139,92,246,0.15)]"
                  data-aos="fade-up"
                  data-aos-duration="1000"
                  data-aos-once="true"
                  data-aos-delay="200"
                >
                  <div className="flex items-start gap-4">
                    {/* Company Logo Badge */}
                    {exp.gambar && (
                      <div className="bg-zinc-900/80 p-2.5 rounded-xl border border-zinc-800 shrink-0">
                        <img
                          src={exp.gambar}
                          alt={company}
                          className="w-10 h-10 object-contain"
                        />
                      </div>
                    )}

                    <div className="flex-1">
                      {/* Badge Year & Job Type */}
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-violet-500/10 text-violet-400 border border-violet-500/10">
                          <i className="ri-calendar-line text-[10px]" />
                          {exp.tahun}
                        </span>
                        {jobType && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-zinc-800 text-zinc-300 border border-zinc-700/50">
                            {jobType}
                          </span>
                        )}
                      </div>

                      {/* Position Title */}
                      <h3 className="text-xl font-bold text-white tracking-tight leading-snug">
                        {exp.posisi}
                      </h3>

                      {/* Company Name */}
                      <p className="text-zinc-300 font-medium text-sm mt-1 mb-3 flex items-center gap-1">
                        <i className="ri-building-4-line text-violet-400/80" />
                        {company}
                      </p>

                      {/* Description */}
                      {exp.desk && (
                        <p className="text-zinc-300 text-sm leading-relaxed text-justify mb-3">
                          {exp.desk}
                        </p>
                      )}

                      {/* Points / Tasks */}
                      {exp.points && exp.points.length > 0 && (
                        <ul className="space-y-2 mb-4">
                          {exp.points.map((point, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-zinc-400 text-sm leading-relaxed">
                              <i className="ri-arrow-right-s-line text-violet-400 shrink-0 mt-0.5 text-base" />
                              <span className="text-justify" dangerouslySetInnerHTML={{ __html: point }} />
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* Tools Used Badge */}
                      {exp.tools && exp.tools.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-3 border-t border-zinc-800/40">
                          {exp.tools.map((tool, idx) => (
                            <span
                              key={idx}
                              className="text-[11px] font-medium px-2.5 py-0.5 rounded bg-zinc-900/60 text-zinc-400 border border-zinc-800/50"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Timeline;
