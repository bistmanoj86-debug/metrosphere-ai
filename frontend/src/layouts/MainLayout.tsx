import { useState, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity,
  Cpu,
  RadioTower,
  ShieldCheck,
} from "lucide-react";

import { Sidebar } from "@/components/Sidebar";
import { TopBar } from "@/components/TopBar";
import { NotificationPanel } from "@/components/NotificationPanel";
import { AIChatbot } from "@/components/AIChatbot";

import { useSocket } from "@/context/SocketContext";
import { useNotifications } from "@/context/NotificationContext";

export function MainLayout() {

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [showNotifications, setShowNotifications] = useState(false);

  const [showAIChat, setShowAIChat] = useState(false);

  const location = useLocation();

  const { isConnected } = useSocket();

  const { addNotification } = useNotifications();

  useEffect(() => {

    if (isConnected) {

      addNotification({
        type: "success",
        title: "System Online",
        message: "Real-time data connection established",
      });

    }

  }, [addNotification, isConnected]);

  return (

    <div className="metro-aurora flex h-screen text-gray-100 overflow-hidden relative">

      {/* BACKGROUND */}

      <div className="fixed inset-0 pointer-events-none z-0">

        <div className="absolute inset-0 cyber-grid opacity-35" />

        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(6,182,212,0.12),transparent_28%,rgba(139,92,246,0.10)_62%,transparent_88%)]" />

        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-cyan-400/10 to-transparent" />

      </div>

      {/* SIDEBAR */}

      <motion.aside
        initial={false}
        animate={{
          width: sidebarCollapsed ? 80 : 280,
        }}
        transition={{
          duration: 0.3,
          ease: "easeInOut",
        }}
        className="relative z-50 flex-shrink-0"
      >

        <Sidebar collapsed={sidebarCollapsed} />

      </motion.aside>

      {/* MAIN CONTENT */}

      <div className="flex-1 flex flex-col relative z-50 min-w-0">

        {/* TOPBAR */}

        <TopBar
          onToggleSidebar={() =>
            setSidebarCollapsed(!sidebarCollapsed)
          }
          onToggleNotifications={() =>
            setShowNotifications(!showNotifications)
          }
          onToggleAIChat={() =>
            setShowAIChat(!showAIChat)
          }
          sidebarCollapsed={sidebarCollapsed}
        />

        <DashboardStatusBar
          pathname={location.pathname}
          isConnected={isConnected}
        />

        {/* PAGE CONTENT */}

        <main className="flex-1 overflow-y-auto overflow-x-hidden scrollbar-thin relative z-0">

          <div className="mx-auto flex min-h-full w-full max-w-[1920px] flex-col px-4 py-4 sm:px-5 md:px-6 md:py-5 xl:px-8 xl:py-6">

            <AnimatePresence mode="wait">

              <motion.div
                key={location.pathname}
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  y: -20,
                }}
                transition={{
                  duration: 0.3,
                }}
                className="dashboard-page-frame relative z-0 min-h-full w-full flex-1"
                style={{
                  pointerEvents: "auto",
                }}
              >

                <Outlet />

              </motion.div>

            </AnimatePresence>

          </div>

        </main>

      </div>

      {/* NOTIFICATION PANEL */}

      <AnimatePresence>

        {showNotifications && (

          <motion.div
            initial={{
              x: 400,
              opacity: 0,
            }}
            animate={{
              x: 0,
              opacity: 1,
            }}
            exit={{
              x: 400,
              opacity: 0,
            }}
            transition={{
              duration: 0.3,
            }}
            className="fixed right-0 top-0 h-full w-96 z-[999]"
          >

            <NotificationPanel
              onClose={() =>
                setShowNotifications(false)
              }
            />

          </motion.div>

        )}

      </AnimatePresence>

      {/* AI CHATBOT */}

      <AnimatePresence>

        {showAIChat && (

          <motion.div
            initial={{
              y: 400,
              opacity: 0,
            }}
            animate={{
              y: 0,
              opacity: 1,
            }}
            exit={{
              y: 400,
              opacity: 0,
            }}
            transition={{
              duration: 0.3,
            }}
            className="fixed bottom-4 left-4 right-4 h-[min(620px,calc(100vh-2rem))] z-[999] sm:left-auto sm:w-96"
          >

            <AIChatbot
              onClose={() =>
                setShowAIChat(false)
              }
            />

          </motion.div>

        )}

      </AnimatePresence>

    </div>

  );
}

type DashboardStatusBarProps = {
  pathname: string;
  isConnected: boolean;
};

function DashboardStatusBar({
  pathname,
  isConnected,
}: DashboardStatusBarProps) {
  const activeModule = formatRouteLabel(pathname);

  return (
    <div className="relative z-40 border-y border-cyan-400/10 bg-[#05070f]/55 px-4 py-2 backdrop-blur-2xl md:px-6">
      <div className="mx-auto flex w-full max-w-[1920px] flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
        <div className="flex min-w-0 items-center gap-3">
          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_16px_rgba(52,211,153,0.9)]" />
          <span className="truncate font-semibold uppercase tracking-[0.22em] text-cyan-200">
            {activeModule}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-4">
          <StatusItem
            icon={RadioTower}
            label={isConnected ? "Realtime Online" : "Realtime Offline"}
            tone={isConnected ? "text-emerald-300" : "text-rose-300"}
          />
          <StatusItem
            icon={ShieldCheck}
            label="Secure Shell"
            tone="text-cyan-200"
          />
          <StatusItem
            icon={Cpu}
            label="MetroSphere AI"
            tone="text-violet-200"
          />
        </div>
      </div>
    </div>
  );
}

type StatusItemProps = {
  icon: typeof Activity;
  label: string;
  tone: string;
};

function StatusItem({
  icon: Icon,
  label,
  tone,
}: StatusItemProps) {
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap ${tone}`}>
      <Icon className="h-3.5 w-3.5" />
      {label}
    </span>
  );
}

function formatRouteLabel(pathname: string) {
  const route = pathname.replace(/^\/+/, "") || "dashboard";

  return route
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}
