import { Coffee, Download, MapPin, Zap } from "lucide-react";
import { motion } from "motion/react";
import type { PortfolioInfo } from "../../backend.d";

interface AboutSectionProps {
  portfolioInfo: PortfolioInfo;
}

export default function AboutSection({ portfolioInfo }: AboutSectionProps) {
  const profileImageUrl =
    portfolioInfo.profileImage?.getDirectURL() ??
    "/assets/generated/profile-avatar.dim_400x400.jpg";

  return (
    <section id="about" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 section-bg-alt" />
      <div className="absolute right-0 top-0 w-96 h-96 bg-primary/3 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex justify-center lg:justify-start"
          >
            <div className="relative">
              {/* Decorative rings */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 25,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "linear",
                }}
                className="absolute -inset-8 rounded-full border border-dashed border-primary/15"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{
                  duration: 35,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "linear",
                }}
                className="absolute -inset-16 rounded-full border border-dashed border-primary/8"
              />

              {/* Main image container */}
              <div className="relative w-72 h-72 lg:w-80 lg:h-80 rounded-3xl overflow-hidden glow-border">
                <img
                  src={profileImageUrl}
                  alt={portfolioInfo.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src =
                      "/assets/generated/profile-avatar.dim_400x400.jpg";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/30 to-transparent" />
              </div>

              {/* Floating badges */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="absolute -bottom-4 -right-4 glass-card rounded-2xl px-4 py-3 flex items-center gap-2"
              >
                <Coffee className="w-4 h-4 text-primary" />
                <span className="font-mono text-xs text-foreground">
                  Open to Work
                </span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="absolute -top-4 -left-4 glass-card rounded-2xl px-4 py-3 flex items-center gap-2"
              >
                <Zap className="w-4 h-4 text-primary" />
                <span className="font-mono text-xs text-foreground">
                  5+ Years
                </span>
              </motion.div>
            </div>
          </motion.div>

          {/* Content column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          >
            <span className="font-mono text-[11px] text-primary/60 tracking-[0.2em] uppercase mb-3 block">
              01 / About Me
            </span>

            <h2 className="font-display font-bold text-4xl lg:text-5xl text-foreground mb-6 leading-tight">
              Crafting Digital{" "}
              <span className="text-gradient-cyan">Experiences</span>
            </h2>

            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              {portfolioInfo.bio}
            </p>

            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
              <MapPin className="w-4 h-4 text-primary" />
              <span>Available worldwide · Remote-first</span>
            </div>

            <div className="flex flex-wrap gap-4">
              {portfolioInfo.resume && (
                <motion.a
                  href={portfolioInfo.resume.getDirectURL()}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold text-sm shadow-glow-sm hover:shadow-glow-md transition-all duration-300"
                >
                  <Download className="w-4 h-4" />
                  Download Resume
                </motion.a>
              )}
              <motion.button
                onClick={() =>
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-2 px-6 py-3 glass-card rounded-full font-semibold text-sm text-foreground hover:border-primary/50 transition-all duration-300"
              >
                Get In Touch
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
