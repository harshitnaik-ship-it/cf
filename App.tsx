import { useState, useEffect, useCallback } from "react";
import type { User, CivicIssue, Language, IssueStatus } from "./types.ts";
import { localizeDocument, translate } from "./lib/i18n.ts";
import { loadDemoReports, updateDemoReport } from "./lib/demoStorage.ts";
import Header from "./components/Header.tsx";
import CitizenPortal from "./components/CitizenPortal.tsx";
import IntegrityPortal from "./components/IntegrityPortal.tsx";
import AuthorityDashboard from "./components/AuthorityDashboard.tsx";
import FieldOfficerPortal from "./components/FieldOfficerPortal.tsx";
import AnalyticsDashboard from "./components/AnalyticsDashboard.tsx";
import IssueDetailModal from "./components/IssueDetailModal.tsx";
import { VoiceCommandButton } from "./components/VoiceControls.tsx";
import RoleSelectionScreen from "./components/RoleSelectionScreen.tsx";
import InteractiveBackground from "./components/InteractiveBackground.tsx";
import AdminLogin from "./components/AdminLogin.tsx";
import CommandPalette from "./components/CommandPalette.tsx";

type UserRole = "public" | "user" | "admin";

const DEFAULT_MOCK_USER: User = {
  id: "usr-citizen-01",
  name: "CivicAI Citizen",
  email: "citizen@civicai.local",
  phone: "+15550000001",
  role: "citizen",
  tenantId: "municipality-sf",
  reputationScore: 100,
  createdAt: "2026-01-01T00:00:00.000Z",
};

const DEFAULT_MOCK_ADMIN: User = {
  id: "usr-admin-01",
  name: "CivicAI Administrator",
  email: "admin@civicai.local",
  role: "admin",
  tenantId: "municipality-sf",
  department: "City Operations",
  createdAt: "2026-01-01T00:00:00.000Z",
};

export default function App() {
  const [userRole, setUserRole] = useState<UserRole>("public");
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [currentUser, setCurrentUser] = useState<User>(DEFAULT_MOCK_USER);
  const [language, setLanguage] = useState<Language>(() => {
    const savedLanguage = localStorage.getItem("civicai-language");
    return savedLanguage === "hi" || savedLanguage === "es" || savedLanguage === "fr" || savedLanguage === "zh" || savedLanguage === "bn"
      ? savedLanguage
      : "en";
  });
  const [activePortalTab, setActivePortalTab] = useState<
    "citizen" | "integrity" | "authority" | "officer" | "analytics"
  >("citizen");
  const [voiceReportRequest, setVoiceReportRequest] = useState(0);

  const [issues, setIssues] = useState<CivicIssue[]>([]);
  const [selectedIssue, setSelectedIssue] = useState<CivicIssue | null>(null);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const handleOpenPalette = () => setIsCommandPaletteOpen(true);
    window.addEventListener("open-command-palette", handleOpenPalette);
    return () => window.removeEventListener("open-command-palette", handleOpenPalette);
  }, []);

  useEffect(() => {
    localStorage.removeItem("token");
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setCurrentUser(DEFAULT_MOCK_USER);
    setActivePortalTab("citizen");
    setUserRole("public");
    setShowAdminLogin(false);
  };

  const handleRoleSelect = (role: Exclude<UserRole, "public">) => {
    if (role === "admin") {
      // Show the admin login screen instead of going directly to the dashboard
      setShowAdminLogin(true);
      return;
    }
    setUserRole(role);
    setCurrentUser(DEFAULT_MOCK_USER);
    setActivePortalTab("citizen");
  };

  const handleAdminLoginSuccess = () => {
    setShowAdminLogin(false);
    setUserRole("admin");
    setCurrentUser(DEFAULT_MOCK_ADMIN);
    setActivePortalTab("authority");
  };

  const handlePortalTabChange = (tab: typeof activePortalTab) => {
    const allowed = tab === "citizen"
      || (tab === "authority" || tab === "analytics") && currentUser?.role === "admin"
      || tab === "officer" && (currentUser?.role === "officer" || currentUser?.role === "admin")
      || tab === "integrity" && (currentUser?.role === "investigator" || currentUser?.role === "admin");
    if (allowed) setActivePortalTab(tab);
  };

  // Fetch all issues
  const fetchIssues = useCallback(async () => {
    setIssues(loadDemoReports());
  }, []);

  // Alias for refreshing issues expected by dashboards
  const refreshIssues = async () => {
    await fetchIssues();
  };

  // Status update handler for Authority Dashboard
  const handleUpdateStatus = async (
    issueId: string,
    status: IssueStatus,
    comment?: string,
    assignedDepartment?: string,
    slaHours?: number
  ) => {
    const existing = loadDemoReports().find((issue) => issue.id === issueId);
    if (!existing) return;
    const updated: CivicIssue = {
      ...existing,
      status,
      assignedDepartment: assignedDepartment || existing.assignedDepartment,
      slaHours: slaHours || existing.slaHours,
      resolutionNotes: status === "resolved" ? comment || existing.resolutionNotes : existing.resolutionNotes,
      updatedAt: new Date().toISOString(),
    };
    updateDemoReport(updated);
    setIssues((previous) => previous.map((issue) => issue.id === issueId ? updated : issue));
  };

  useEffect(() => {
    if (!currentUser) return;
    fetchIssues();
    const interval = setInterval(fetchIssues, 25000); // Polling every 25 seconds
    return () => clearInterval(interval);
  }, [currentUser, fetchIssues]);

  const handleIssueUpdated = (updated: CivicIssue) => {
    setSelectedIssue(updated);
    setIssues((prev) => updateDemoReport(updated).length ? prev.map((i) => (i.id === updated.id ? updated : i)) : prev);
  };

  const handleReportCreated = (report: CivicIssue) => {
    setIssues((previous) => [report, ...previous.filter((issue) => issue.id !== report.id)]);
  };

  const handleVoiceCommand = (spokenCommand: string): boolean => {
    const command = spokenCommand.toLowerCase().replace(/[.!?]/g, "").trim();
    if (command.includes("create new") || command.includes("new issue") || command.includes("report issue")) {
      handlePortalTabChange("citizen");
      setVoiceReportRequest((request) => request + 1);
      return true;
    } else if (command.includes("dashboard") || command.includes("authority")) {
      handlePortalTabChange("authority");
      return currentUser?.role === "admin";
    } else if (command.includes("analytics") || command.includes("reports overview")) {
      handlePortalTabChange("analytics");
      return currentUser?.role === "admin";
    } else if (command.includes("integrity") || command.includes("whistleblower")) {
      handlePortalTabChange("integrity");
      return currentUser?.role === "investigator" || currentUser?.role === "admin";
    } else if (command.includes("officer") || command.includes("field work")) {
      handlePortalTabChange("officer");
      return currentUser?.role === "officer" || currentUser?.role === "admin";
    } else if (command.includes("citizen") || command.includes("home")) {
      handlePortalTabChange("citizen");
      return true;
    }
    return false;
  };

  useEffect(() => {
    localStorage.setItem("civicai-language", language);
    document.documentElement.lang = language;
    localizeDocument(language);

    const observer = new MutationObserver(() => localizeDocument(language));
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [language]);

  if (userRole === "public") {
    // Show admin login screen if admin was selected
    if (showAdminLogin) {
      return (
        <>
          <InteractiveBackground />
          <AdminLogin
            onLogin={handleAdminLoginSuccess}
            onBack={() => setShowAdminLogin(false)}
          />
        </>
      );
    }
    return (
      <>
        <InteractiveBackground />
        <RoleSelectionScreen onSelectRole={handleRoleSelect} />
      </>
    );
  }

  return (
    <div key={language} className="municipal-app min-h-screen bg-[#0B0F19] text-[#F8FAFC] flex flex-col selection:bg-[#00F2FE]/30 selection:text-white relative">
      <InteractiveBackground />

      {/* Global Application Header */}
      <Header
        currentUser={currentUser}
        activePortalTab={activePortalTab}
        onPortalTabChange={handlePortalTabChange}
        language={language}
        onLanguageChange={setLanguage}
        onLogout={handleLogout}
      />

      {/* Main View Portals */}
      <main data-localize-root="true" className="flex-1 relative z-10">
        {activePortalTab === "citizen" && (
          <CitizenPortal
            currentUser={currentUser}
            language={language}
            onOpenIntegrity={() => {
              setActivePortalTab("integrity");
            }}
            onSelectIssue={setSelectedIssue}
            issues={issues}
            onRefreshIssues={fetchIssues}
            onReportCreated={handleReportCreated}
            voiceOpenReport={voiceReportRequest}
          />
        )}

        {activePortalTab === "integrity" && (
          <IntegrityPortal currentUser={currentUser} language={language} />
        )}

        {activePortalTab === "authority" && (
          <AuthorityDashboard
            issues={issues}
            currentUser={currentUser}
            language={language}
            onUpdateStatus={handleUpdateStatus}
            onSelectIssue={setSelectedIssue}
            onRefreshIssues={refreshIssues}
          />
        )}

        {activePortalTab === "officer" && (
          <FieldOfficerPortal
            currentUser={currentUser}
            language={language}
            issues={issues}
            onSelectIssue={setSelectedIssue}
            onRefreshIssues={fetchIssues}
          />
        )}

        {activePortalTab === "analytics" && (
          <AnalyticsDashboard issues={issues} language={language} onSelectIssue={setSelectedIssue} />
        )}
      </main>

      {/* Footer */}
      <footer className="hidden sm:flex h-12 border-t border-white/5 px-8 items-center justify-between text-[10px] text-slate-400 bg-[#0B0F19]/90 relative z-10 backdrop-blur-md">
        <p>{translate(language, "footer")}</p>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 font-mono">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span> API: 14ms
          </span>
          <span className="flex items-center gap-1.5 font-mono">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span> {translate(language, "database")}
          </span>
          <span className="flex items-center gap-1.5 font-mono">
            <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span> {translate(language, "aiNode")}
          </span>
        </div>
      </footer>

      {/* Modal: Deep Issue Lifecycle & Verification */}
      {selectedIssue && (
        <IssueDetailModal
          issue={selectedIssue}
          currentUser={currentUser}
          language={language}
          onClose={() => setSelectedIssue(null)}
          onIssueUpdated={handleIssueUpdated}
        />
      )}
      
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onSelectPortal={handlePortalTabChange}
        onSelectIssue={setSelectedIssue}
        issues={issues}
        language={language}
        onLanguageChange={setLanguage}
      />
      
      <VoiceCommandButton onCommand={handleVoiceCommand} />
    </div>
  );
}