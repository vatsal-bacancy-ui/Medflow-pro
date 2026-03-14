import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Pill, LogOut } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import type { UserRole } from "../../data/seedData";
import { roleThemes, getInitials } from "../../config/portal";

// ─────────── Types ───────────
export interface NavItem {
  icon: LucideIcon;
  label: string;
  key: string;
}

interface PortalLayoutProps {
  role: UserRole;
  navItems: NavItem[];
  activeTab: string;
  onTabChange: (key: string) => void;
  /** Optional content for the top bar area (search, notifications, etc.) */
  topBar?: ReactNode;
  children: ReactNode;
}

// ─────────── Component ───────────
export function PortalLayout({
  role,
  navItems,
  activeTab,
  onTabChange,
  topBar,
  children,
}: PortalLayoutProps) {
  const { currentUser, logout } = useAuth();
  const theme = roleThemes[role];
  const RoleIcon = theme.icon;

  return (
    <div className="flex h-screen w-full bg-[#f0f2f5]">
      {/* ──── Sidebar ──── */}
      <aside
        className={`w-[220px] min-w-[220px] bg-gradient-to-b ${theme.sidebarGradient} rounded-2xl flex flex-col justify-between p-5 m-3 mr-0`}
      >
        {/* Top: Logo + Nav */}
        <div>
          <div className="flex items-center gap-2 mb-8">
            <div
              className={`w-8 h-8 bg-gradient-to-br ${theme.logoBg} rounded-lg flex items-center justify-center shadow-lg shadow-black/10`}
            >
              <Pill className="w-4 h-4 text-white" />
            </div>
            <span className="text-white text-[17px]" style={{ fontWeight: 600 }}>
              MedFlow Pro
            </span>
          </div>

          <div className="mb-2">
            <span className={`text-[11px] ${theme.accentText50} uppercase tracking-wider`}>
              {theme.navLabel}
            </span>
          </div>

          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <button
                key={item.key}
                onClick={() => onTabChange(item.key)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] transition-all cursor-pointer ${
                  activeTab === item.key
                    ? "bg-white/20 text-white shadow-sm"
                    : `${theme.accentText50} hover:bg-white/10 hover:text-white`
                }`}
                style={{ fontWeight: activeTab === item.key ? 500 : 400 }}
              >
                <item.icon className="w-[18px] h-[18px]" />
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Bottom: Sign Out + User info */}
        <div>
          <button
            onClick={logout}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] text-red-200/70 hover:bg-red-500/10 hover:text-red-200 transition-all w-full cursor-pointer mb-4"
          >
            <LogOut className="w-[18px] h-[18px]" />
            Sign Out
          </button>

          <span className={`text-[10px] ${theme.accentText40} uppercase tracking-wider`}>
            Logged in as
          </span>
          <div className="flex items-center gap-2.5 mt-2">
            <div className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center">
              {role === "pharmacy" || role === "admin" ? (
                <RoleIcon className={`w-4 h-4 ${theme.accentText80}`} />
              ) : (
                <span className={`${theme.accentText80} text-[12px]`} style={{ fontWeight: 600 }}>
                  {currentUser ? getInitials(currentUser.name) : "??"}
                </span>
              )}
            </div>
            <div>
              <p className="text-white text-[13px]" style={{ fontWeight: 500 }}>
                {currentUser?.name}
              </p>
              <p className={`${theme.accentText50} text-[11px]`}>{theme.label}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* ──── Main Content ──── */}
      <main className="flex-1 overflow-y-auto p-6">
        {topBar && <div className="mb-6">{topBar}</div>}
        {children}
      </main>
    </div>
  );
}