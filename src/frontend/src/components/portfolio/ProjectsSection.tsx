import { ExternalLink, Github } from "lucide-react";
import { motion } from "motion/react";
import type { Project } from "../../backend.d";

const PROJECT_IMAGES: Record<number, string> = {
  1: "/assets/generated/project-ecommerce.dim_600x400.jpg",
  2: "/assets/generated/project-ai-dashboard.dim_600x400.jpg",
  3: "/assets/generated/project-banking.dim_600x400.jpg",
};

interface ProjectsSectionProps {
  projects: Project[];
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const imageUrl =
    project.image?.getDirectURL() ??
    PROJECT_IMAGES[(index % 3) + 1] ??
    "/assets/generated/project-ecommerce.dim_600x400.jpg";

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -8 }}
      className="group relative glass-card rounded-2xl overflow-hidden glow-border-hover transition-all duration-500"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={imageUrl}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          onError={(e) => {
            e.currentTarget.src = PROJECT_IMAGES[1];
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />

        {/* Hover overlay with links */}
        <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
          {project.liveUrl && project.liveUrl !== "#" && (
            <motion.a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-full text-sm font-semibold shadow-glow-sm"
              onClick={(e) => e.stopPropagation()}
            >
              <ExternalLink className="w-4 h-4" />
              Live Demo
            </motion.a>
          )}
          {project.githubUrl && project.githubUrl !== "#" && (
            <motion.a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-5 py-2.5 glass-card rounded-full text-sm font-semibold"
              onClick={(e) => e.stopPropagation()}
            >
              <Github className="w-4 h-4" />
              GitHub
            </motion.a>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-display font-bold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-2">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {project.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 bg-primary/8 rounded-md text-xs text-primary/80 font-mono border border-primary/15 tracking-wide"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Inline links — always visible, minimal */}
        <div className="flex items-center gap-4 pt-4 mt-2 border-t border-border/50">
          <a
            href={project.liveUrl || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors font-medium group/link"
          >
            <ExternalLink className="w-3 h-3 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
            Live Demo
          </a>
          <a
            href={project.githubUrl || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors font-medium"
          >
            <Github className="w-3 h-3" />
            Source
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section id="projects" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 section-bg-alt" />
      <div className="absolute right-1/4 bottom-1/4 w-80 h-80 bg-accent/4 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-[11px] text-primary/60 tracking-[0.2em] uppercase mb-3 block">
            03 / Portfolio
          </span>
          <h2 className="font-display font-bold text-4xl lg:text-5xl text-foreground mb-4">
            Featured <span className="text-gradient-cyan">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
            A selection of work that showcases my range across frontend,
            backend, and full-stack development.
          </p>
        </motion.div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects
            .slice()
            .sort((a, b) => Number(a.displayOrder) - Number(b.displayOrder))
            .map((project, i) => (
              <ProjectCard
                key={project.id.toString()}
                project={project}
                index={i}
              />
            ))}
        </div>
      </div>
    </section>
  );
}
