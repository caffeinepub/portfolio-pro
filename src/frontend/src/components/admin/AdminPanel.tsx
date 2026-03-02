import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Lock, LogOut, Shield } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { mergeWithSample } from "../../data/sampleData";
import { usePortfolioData } from "../../hooks/useQueries";
import FilesTab from "./tabs/FilesTab";
import PortfolioInfoTab from "./tabs/PortfolioInfoTab";
import ProjectsTab from "./tabs/ProjectsTab";
import SkillsTab from "./tabs/SkillsTab";
import SocialLinksTab from "./tabs/SocialLinksTab";
import VideosTab from "./tabs/VideosTab";

const ADMIN_PASSWORD = "Cyberz777";

interface AdminPanelProps {
  onBack: () => void;
}

export default function AdminPanel({ onBack }: AdminPanelProps) {
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(
    () => sessionStorage.getItem("adminAuthenticated") === "true",
  );
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { data: portfolioDataRaw } = usePortfolioData();
  const qc = useQueryClient();

  const portfolioData = portfolioDataRaw
    ? mergeWithSample(portfolioDataRaw)
    : null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      if (password === ADMIN_PASSWORD) {
        sessionStorage.setItem("adminAuthenticated", "true");
        setIsAdminAuthenticated(true);
        setPasswordError("");
      } else {
        setPasswordError("Incorrect password. Try again.");
      }
      setIsSubmitting(false);
      setPassword("");
    }, 300);
  };

  const handleLogout = () => {
    sessionStorage.removeItem("adminAuthenticated");
    setIsAdminAuthenticated(false);
    qc.clear();
    setPassword("");
    setPasswordError("");
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 30 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen bg-background"
    >
      {/* Admin header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={onBack}
              className="gap-2 text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Portfolio
            </Button>
            <div className="h-5 w-px bg-border" />
            <span className="font-display font-bold text-foreground">
              Admin Panel
            </span>
          </div>

          {isAdminAuthenticated && (
            <Button
              onClick={handleLogout}
              variant="outline"
              size="sm"
              className="gap-2"
            >
              <LogOut className="w-3.5 h-3.5" />
              Log Out
            </Button>
          )}
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Password login gate */}
        {!isAdminAuthenticated && (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card rounded-3xl p-12 max-w-md w-full glow-border"
            >
              {/* Shield icon */}
              <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-6">
                <Shield className="w-7 h-7 text-primary" />
              </div>

              <h2 className="font-display font-bold text-2xl text-foreground mb-2">
                Admin Login
              </h2>
              <p className="text-muted-foreground text-sm mb-8">
                Enter your admin password to access the panel.
              </p>

              <form onSubmit={handleLogin} className="text-left space-y-4">
                <div className="space-y-2">
                  <Label
                    htmlFor="admin-password"
                    className="text-sm font-medium text-foreground"
                  >
                    Password
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                    <Input
                      id="admin-password"
                      type="password"
                      placeholder="Enter admin password"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (passwordError) setPasswordError("");
                      }}
                      className="pl-10"
                      autoFocus
                      autoComplete="current-password"
                    />
                  </div>
                  {passwordError && (
                    <motion.p
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-sm text-destructive"
                    >
                      {passwordError}
                    </motion.p>
                  )}
                </div>

                <Button
                  type="submit"
                  className="w-full gap-2"
                  size="lg"
                  disabled={isSubmitting || !password}
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4" />
                      Login
                    </>
                  )}
                </Button>
              </form>
            </motion.div>
          </div>
        )}

        {/* Admin panel content */}
        {isAdminAuthenticated && portfolioData && (
          <AdminTabs portfolioData={portfolioData} />
        )}
      </div>
    </motion.div>
  );
}

function AdminTabs({
  portfolioData,
}: { portfolioData: ReturnType<typeof mergeWithSample> }) {
  const [activeTab, setActiveTab] = useState("info");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="mb-8 flex flex-wrap gap-1 h-auto bg-card border border-border rounded-xl p-1.5">
          {[
            { value: "info", label: "Portfolio Info" },
            { value: "projects", label: "Projects" },
            { value: "videos", label: "Videos" },
            { value: "files", label: "Files" },
            { value: "skills", label: "Skills" },
            { value: "social", label: "Social Links" },
          ].map((tab) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className="text-xs sm:text-sm data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg px-3 sm:px-4 py-2 transition-all"
            >
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        <AnimatePresence mode="wait">
          <TabsContent value="info" className="mt-0">
            <PortfolioInfoTab portfolioInfo={portfolioData.portfolioInfo} />
          </TabsContent>
          <TabsContent value="projects" className="mt-0">
            <ProjectsTab projects={portfolioData.projects} />
          </TabsContent>
          <TabsContent value="videos" className="mt-0">
            <VideosTab videos={portfolioData.videos} />
          </TabsContent>
          <TabsContent value="files" className="mt-0">
            <FilesTab files={portfolioData.files} />
          </TabsContent>
          <TabsContent value="skills" className="mt-0">
            <SkillsTab skills={portfolioData.skills} />
          </TabsContent>
          <TabsContent value="social" className="mt-0">
            <SocialLinksTab socialLinks={portfolioData.socialLinks} />
          </TabsContent>
        </AnimatePresence>
      </Tabs>
    </motion.div>
  );
}
