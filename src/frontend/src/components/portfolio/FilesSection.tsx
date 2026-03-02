import {
  Download,
  File,
  FileCode,
  FileImage,
  FileText,
  HardDrive,
} from "lucide-react";
import { motion } from "motion/react";
import type { FileItem } from "../../backend.d";

interface FilesSectionProps {
  files: FileItem[];
}

function getFileIcon(fileType: string) {
  const type = fileType.toLowerCase();
  if (type.includes("pdf") || type.includes("doc")) return FileText;
  if (type.includes("image") || type.includes("png") || type.includes("jpg"))
    return FileImage;
  if (type.includes("code") || type.includes("js") || type.includes("ts"))
    return FileCode;
  return File;
}

function getFileColor(fileType: string): string {
  const type = fileType.toLowerCase();
  if (type.includes("pdf")) return "oklch(0.65 0.24 27)";
  if (type.includes("doc") || type.includes("word"))
    return "oklch(0.60 0.22 240)";
  if (type.includes("xls") || type.includes("sheet"))
    return "oklch(0.65 0.22 160)";
  if (type.includes("image")) return "oklch(0.70 0.20 310)";
  return "oklch(0.78 0.18 198)";
}

function FileCard({ file, index }: { file: FileItem; index: number }) {
  const FileIcon = getFileIcon(file.fileType);
  const color = getFileColor(file.fileType);
  const downloadUrl = file.file?.getDirectURL() ?? "#";

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -4 }}
      className="group glass-card rounded-2xl p-6 glow-border-hover transition-all duration-300 flex items-start gap-4"
    >
      {/* Icon */}
      <div
        className="shrink-0 w-12 h-12 rounded-xl flex items-center justify-center"
        style={{ background: `${color}15`, border: `1px solid ${color}30` }}
      >
        <FileIcon className="w-6 h-6" style={{ color }} />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <h3 className="font-display font-bold text-base text-foreground mb-1 truncate group-hover:text-primary transition-colors">
          {file.name}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2 mb-3">
          {file.description}
        </p>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
            <HardDrive className="w-3 h-3" />
            {file.fileSize}
          </span>
          <span
            className="px-2 py-0.5 rounded-full text-xs font-medium"
            style={{
              color,
              background: `${color}15`,
              border: `1px solid ${color}25`,
            }}
          >
            {file.fileType}
          </span>
        </div>
      </div>

      {/* Download button */}
      <motion.a
        href={downloadUrl}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="shrink-0 flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-xl text-sm font-medium border border-primary/20 hover:bg-primary/20 hover:border-primary/40 transition-all duration-200 group/btn"
        title={`Download ${file.name}`}
      >
        <Download className="w-4 h-4 group-hover/btn:translate-y-0.5 transition-transform" />
        <span className="hidden sm:inline">Download</span>
      </motion.a>
    </motion.article>
  );
}

export default function FilesSection({ files }: FilesSectionProps) {
  return (
    <section id="files" className="relative py-24 lg:py-32 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{ background: "oklch(0.10 0.007 255)" }}
      />
      <div className="absolute right-1/4 top-1/2 w-64 h-64 bg-primary/4 rounded-full blur-3xl pointer-events-none" />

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
            05 / Resources
          </span>
          <h2 className="font-display font-bold text-4xl lg:text-5xl text-foreground mb-4 leading-tight">
            Files & <span className="text-gradient-cyan">Documents</span>
          </h2>
          <div className="h-px w-16 bg-primary/40" />
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-4">
          {files.map((file, i) => (
            <FileCard key={file.id.toString()} file={file} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
