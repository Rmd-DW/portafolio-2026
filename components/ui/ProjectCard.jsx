import Link from 'next/link';

export default function ProjectCard({ project, index = 0 }) {
  return (
    <div className="bg-[#121824] border border-[#1F2A3D] rounded-2xl overflow-hidden flex flex-col hover:border-[#2EE6FF]/50 hover:bg-[#162030] transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-[#2EE6FF]/10 group">
      <Link href={`/proyecto/${project.slug}`} className="flex flex-col flex-grow">
        {/* Cover image container */}
        <div className="w-full h-52 overflow-hidden bg-[#0A0E17] relative">
          <img
            src={project.image}
            alt={project.subtitle}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121824] via-transparent to-transparent opacity-60" />
        </div>

        {/* Card Body */}
        <div className="p-6 flex flex-col flex-grow">
          <div className="flex items-center justify-between gap-2 mb-2">
            <h3 className="font-display text-base font-bold text-white uppercase tracking-wider group-hover:text-[#2EE6FF] transition-colors">
              {project.title}
            </h3>
            <span className="text-[11px] font-mono text-[#64748B]">
              0{index + 1}
            </span>
          </div>

          <p className="text-xs font-semibold text-[#CBD5E1] mb-2">
            {project.subtitle}
          </p>

          <p className="text-sm text-[#94A3B8] leading-relaxed mb-5 flex-grow font-sans">
            {project.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-[11px] font-bold text-[#2EE6FF] border border-[#2EE6FF]/35 bg-[#2EE6FF]/5 px-2.5 py-1 rounded-md tracking-wider uppercase font-sans"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Action indicator */}
          <div className="inline-flex items-center gap-2 text-xs font-bold text-[#2EE6FF] group-hover:text-white transition-colors duration-200 uppercase tracking-wide mt-auto">
            <span>{project.ctaText || 'Ver caso de estudio'}</span>
            <span className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
              →
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
}
