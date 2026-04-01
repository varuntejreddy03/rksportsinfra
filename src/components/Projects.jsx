import { useMemo, useState } from 'react';
import SectionHeading from './SectionHeading';
import { projects, projectFilters } from '../data/projects';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') {
      return projects;
    }

    return projects.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <section
      id="projects"
      data-section
      className="-mt-8 bg-brand-steel section-shell clip-diagonal-up"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <SectionHeading
            eyebrow="SELECTED BUILDS ACROSS THE REGION"
            title="OUR PROJECTS"
            description="A portfolio shaped by athlete experience, visual drama, and infrastructure-grade execution."
            align="center"
          />
        </div>

        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {projectFilters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`min-h-[44px] rounded-full px-3 py-1 font-body text-[10px] font-bold uppercase tracking-widest transition sm:px-5 sm:py-2 sm:text-xs ${
                activeFilter === filter
                  ? 'bg-cyan-400 text-[#0B0F1A]'
                  : 'border border-white/10 text-white/50 hover:border-cyan-400/50'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="columns-1 gap-6 md:columns-2 xl:columns-3">
          {filteredProjects.map((project) => (
            <article
              key={project.name}
              className="group mb-6 break-inside-avoid cursor-pointer overflow-hidden rounded-2xl"
            >
              <div className={`relative ${project.heightClass}`}>
                <img
                  src={project.image}
                  alt={project.name}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                <div className="absolute bottom-0 p-6">
                  <p className="mb-1 font-body text-xs font-bold uppercase tracking-widest text-cyan-400">
                    {project.location}
                  </p>
                  <h3 className="font-display text-3xl leading-tight text-white">{project.name}</h3>
                  <p
                    className="mt-2 max-w-sm font-body text-sm text-white/70"
                    style={{
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}
                  >
                    {project.desc}
                  </p>
                  <button
                    type="button"
                    className="mt-4 translate-y-4 rounded-full border border-cyan-400 px-4 py-2 font-body text-xs uppercase tracking-widest text-cyan-400 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    VIEW DETAILS
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="#contact"
            className="inline-flex min-h-[48px] items-center justify-center rounded-full border-2 border-cyan-400 px-10 py-3 font-body text-sm font-bold uppercase tracking-widest text-cyan-400 transition-all duration-300 hover:bg-cyan-400 hover:text-[#0B0F1A]"
          >
            VIEW ALL PROJECTS
          </a>
        </div>
      </div>
    </section>
  );
}
