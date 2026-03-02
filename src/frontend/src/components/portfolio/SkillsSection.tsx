import { motion } from "motion/react";
import { useState } from "react";
import type { Skill } from "../../backend.d";

interface SkillsSectionProps {
  skills: Skill[];
}

const CATEGORY_CONFIG = {
  frontend: { label: "Frontend", color: "oklch(0.78 0.18 198)" },
  backend: { label: "Backend", color: "oklch(0.70 0.20 160)" },
  other: { label: "Tools & Other", color: "oklch(0.72 0.18 310)" },
};

function SkillBar({ skill, index }: { skill: Skill; index: number }) {
  const level = Number(skill.level);
  const categoryKey = skill.category as keyof typeof CATEGORY_CONFIG;
  const config = CATEGORY_CONFIG[categoryKey] ?? CATEGORY_CONFIG.other;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      className="group"
    >
      <div className="flex justify-between items-center mb-2">
        <span className="font-medium text-sm text-foreground">
          {skill.name}
        </span>
        <span className="font-mono text-xs text-primary">{level}%</span>
      </div>
      <div className="h-2 bg-surface-2 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{
            duration: 1.2,
            delay: index * 0.07 + 0.2,
            ease: [0.4, 0, 0.2, 1],
          }}
          className="h-full rounded-full relative"
          style={{
            background: `linear-gradient(90deg, ${config.color}80, ${config.color})`,
          }}
        >
          <div
            className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full shadow-glow-sm"
            style={{ background: config.color }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function SkillsSection({ skills }: SkillsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const categories = ["all", "frontend", "backend", "other"];
  const filtered =
    activeCategory === "all"
      ? skills
      : skills.filter((s) => s.category === activeCategory);

  const byCategory = {
    frontend: skills.filter((s) => s.category === "frontend"),
    backend: skills.filter((s) => s.category === "backend"),
    other: skills.filter((s) => s.category === "other"),
  };

  return (
    <section id="skills" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-64 h-64 bg-primary/4 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header — left-aligned for rhythm variety */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="font-mono text-[11px] text-primary/60 tracking-[0.2em] uppercase mb-3 block">
            02 / Expertise
          </span>
          <h2 className="font-display font-bold text-4xl lg:text-5xl text-foreground mb-4 leading-tight">
            Skills & <span className="text-gradient-cyan">Technologies</span>
          </h2>
          <div className="h-px w-16 bg-primary/40" />
        </motion.div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground shadow-glow-sm"
                  : "glass-card text-muted-foreground hover:text-foreground hover:border-primary/40"
              }`}
            >
              {cat === "all"
                ? "All Skills"
                : (CATEGORY_CONFIG[cat as keyof typeof CATEGORY_CONFIG]
                    ?.label ?? cat)}
            </button>
          ))}
        </div>

        {/* Skills grid */}
        {activeCategory === "all" ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {(Object.keys(byCategory) as Array<keyof typeof byCategory>).map(
              (cat) => {
                const config = CATEGORY_CONFIG[cat];
                return (
                  <motion.div
                    key={cat}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="glass-card rounded-2xl p-6 glow-border-hover transition-all duration-300"
                  >
                    <h3
                      className="font-display font-bold text-lg mb-6 flex items-center gap-2"
                      style={{ color: config.color }}
                    >
                      <div
                        className="w-2 h-2 rounded-full"
                        style={{
                          background: config.color,
                          boxShadow: `0 0 8px ${config.color}`,
                        }}
                      />
                      {config.label}
                    </h3>
                    <div className="space-y-4">
                      {byCategory[cat].map((skill, i) => (
                        <SkillBar
                          key={skill.id.toString()}
                          skill={skill}
                          index={i}
                        />
                      ))}
                    </div>
                  </motion.div>
                );
              },
            )}
          </div>
        ) : (
          <div className="max-w-2xl mx-auto glass-card rounded-2xl p-8 glow-border">
            <div className="space-y-5">
              {filtered.map((skill, i) => (
                <SkillBar key={skill.id.toString()} skill={skill} index={i} />
              ))}
            </div>
          </div>
        )}

        {/* Tech icons row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 flex flex-wrap justify-center gap-3"
        >
          {[
            "React",
            "TypeScript",
            "Node.js",
            "Python",
            "AWS",
            "Docker",
            "PostgreSQL",
            "GraphQL",
            "Redis",
            "Tailwind",
          ].map((tech) => (
            <span
              key={tech}
              className="px-3 py-1.5 glass-card rounded-lg font-mono text-xs text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors cursor-default"
            >
              {tech}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
