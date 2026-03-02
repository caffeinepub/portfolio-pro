import { Globe } from "lucide-react";
import { motion } from "motion/react";
import {
  SiDribbble,
  SiGithub,
  SiInstagram,
  SiLinkedin,
  SiMedium,
  SiX,
  SiYoutube,
} from "react-icons/si";
import type { SocialLink } from "../../backend.d";

interface ContactSectionProps {
  socialLinks: SocialLink[];
}

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  github: SiGithub,
  linkedin: SiLinkedin,
  twitter: SiX,
  x: SiX,
  youtube: SiYoutube,
  instagram: SiInstagram,
  dribbble: SiDribbble,
  medium: SiMedium,
};

function SocialCard({ link }: { link: SocialLink }) {
  const IconComponent = ICON_MAP[link.iconName.toLowerCase()] ?? Globe;

  return (
    <motion.a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -6, scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className="group flex flex-col items-center gap-3 p-6 glass-card rounded-2xl glow-border-hover transition-all duration-300"
    >
      <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 group-hover:border-primary/40 transition-all duration-300">
        <IconComponent className="w-5 h-5 text-primary" />
      </div>
      <span className="font-medium text-sm text-muted-foreground group-hover:text-foreground transition-colors">
        {link.platform}
      </span>
    </motion.a>
  );
}

export default function ContactSection({ socialLinks }: ContactSectionProps) {
  return (
    <section id="contact" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 section-bg-alt" />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 80% 60% at 50% 100%, oklch(0.78 0.18 198 / 0.08), transparent)",
        }}
      />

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
            06 / Connect
          </span>
          <h2 className="font-display font-bold text-4xl lg:text-5xl text-foreground mb-6">
            Let&apos;s <span className="text-gradient-cyan">Work Together</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            Whether you have a project in mind, want to collaborate, or just
            want to say hi — I&apos;m always open to new opportunities and
            conversations.
          </p>
        </motion.div>

        {/* CTA card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-2xl mx-auto mb-16"
        >
          <div className="glass-card rounded-3xl p-8 text-center glow-border">
            <div className="w-16 h-16 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center mx-auto mb-6">
              <Globe className="w-7 h-7 text-primary" />
            </div>
            <h3 className="font-display font-bold text-2xl text-foreground mb-3">
              Open to Opportunities
            </h3>
            <p className="text-muted-foreground mb-8">
              Available for freelance projects, full-time roles, and consulting
              engagements. Let&apos;s build something amazing together.
            </p>
            <motion.a
              href="mailto:alex@example.com"
              whileHover={{
                scale: 1.03,
                boxShadow: "0 0 40px oklch(0.78 0.18 198 / 0.3)",
              }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-full font-semibold shadow-glow-sm transition-all duration-300"
            >
              Send a Message
            </motion.a>
          </div>
        </motion.div>

        {/* Social links */}
        {socialLinks.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-center text-sm text-muted-foreground mb-6 font-mono tracking-wide">
              Find me on
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {socialLinks.map((link) => (
                <SocialCard key={link.id.toString()} link={link} />
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
