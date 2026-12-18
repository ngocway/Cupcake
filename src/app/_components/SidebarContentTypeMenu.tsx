"use client";

import { useContentStore } from "@/store/useContentStore";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useLocale } from "next-intl";
import { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import { 
  Lock, 
  Settings, 
  Sparkles, 
  GraduationCap, 
  Gamepad2, 
  Layers, 
  BookOpen, 
  CircleHelp, 
  BookOpenText, 
  Bot, 
  Pencil 
} from "lucide-react";
import { useSession } from "next-auth/react";
import { AgeGroupRestrictionModal } from "@/components/modals/AgeGroupRestrictionModal";

interface SidebarContentTypeMenuProps {
  initialStudyAgeGroup?: string;
}

export function SidebarContentTypeMenu({ initialStudyAgeGroup = "" }: SidebarContentTypeMenuProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const locale = useLocale();
  const { data: session } = useSession();

  const [isOpen, setIsOpen] = useState(true);
  const [isRestrictionModalOpen, setIsRestrictionModalOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("english_menu_open");
    if (saved !== null) {
      setIsOpen(saved === "true");
    }

    const handleToggle = (e: any) => {
      setIsOpen(e.detail.open);
    };
    window.addEventListener("toggle-english-menu", handleToggle);
    return () => window.removeEventListener("toggle-english-menu", handleToggle);
  }, []);

  const studyAgeGroupFromStore = useContentStore((s) => (s as any).studyAgeGroup) || "";
  const [cookieAgeGroup, setCookieAgeGroup] = useState<string>("");

  useEffect(() => {
    if (typeof document !== "undefined") {
      const match = document.cookie.match(/(?:^|;\s*)study_age_group=([^;]+)/);
      if (match && match[1]) {
        try {
          setCookieAgeGroup(decodeURIComponent(match[1]));
        } catch {
          setCookieAgeGroup(match[1]);
        }
      }
    }
  }, []);

  const studyAgeGroup = studyAgeGroupFromStore || initialStudyAgeGroup || cookieAgeGroup || "";

  const isKindergarten = useMemo(() => {
    const ag = studyAgeGroup.toLowerCase();
    return ag.includes("kindergarten") || ag.includes("kindergarden") || ag === "kids-2-5" || ag === "kindergarten (< 6 years)";
  }, [studyAgeGroup]);

  const setFilterModalOpen = useContentStore((s) => (s as any).setFilterModalOpen);
  const checkAndRequireOnboarding = useContentStore((s) => (s as any).checkAndRequireOnboarding);

  // Read activeTab from Zustand store (instant, no server round-trip)
  const activeTab = useContentStore((s) => (s as any).activeTab) || "classes";
  const setActiveTab = useContentStore((s) => (s as any).setActiveTab);
  const setMobileSidebarOpen = useContentStore((s) => (s as any).setMobileSidebarOpen);

  const pathname = usePathname();

  const studentClassesLoaded = useContentStore((s) => (s as any).studentClassesLoaded);
  const setStudentClasses = useContentStore((s) => (s as any).setStudentClasses);

  const prefetchClasses = () => {
    if (!session?.user || studentClassesLoaded) return;
    fetch("/api/student/classes")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data) setStudentClasses(data);
      })
      .catch(() => {});
  };

  // Helper check if a tab is locked for Kindergarten users
  const isTabLocked = (tabId: string) => {
    return isKindergarten && (tabId === "lessons" || tabId === "exercises" || tabId === "shadowing");
  };

  // Listen to browser Back / Forward buttons (popstate) to sync activeTab
  useEffect(() => {
    const handlePopState = () => {
      if (pathname === "/") {
        const urlTab = new URLSearchParams(window.location.search).get("tab") || "classes";
        setActiveTab(urlTab);
      }
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [pathname, setActiveTab]);

  // Sync activeTab on initial mount or pathname change (e.g. entering home page from another route)
  useEffect(() => {
    if (pathname === "/") {
      const urlTab = new URLSearchParams(window.location.search).get("tab") || searchParams.get("tab") || "classes";
      if (urlTab !== activeTab) {
        setActiveTab(urlTab);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Direct URL protection check on mount / studyAgeGroup change
  useEffect(() => {
    const urlTab = new URLSearchParams(window.location.search).get("tab");
    if (urlTab && (urlTab === "lessons" || urlTab === "exercises" || urlTab === "shadowing")) {
      if (!studyAgeGroup) {
        setActiveTab("games");
        const p = new URLSearchParams(window.location.search);
        p.set("tab", "games");
        window.history.replaceState(window.history.state, "", `?${p.toString()}`);
        if (setFilterModalOpen) setFilterModalOpen(true);
      } else if (isKindergarten && isTabLocked(urlTab)) {
        setIsRestrictionModalOpen(true);
        setActiveTab("games");
        const p = new URLSearchParams(window.location.search);
        p.set("tab", "games");
        window.history.replaceState(window.history.state, "", `?${p.toString()}`);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isKindergarten, studyAgeGroup]);

  const handleSelectTab = (tabId: string) => {
    // If user has not selected an age group yet and tries to open Reading, Grammar, or Shadowing
    if ((tabId === "lessons" || tabId === "exercises" || tabId === "shadowing") && !studyAgeGroup) {
      setMobileSidebarOpen(false);
      if (checkAndRequireOnboarding) {
        checkAndRequireOnboarding(() => {
          setActiveTab(tabId);
          if (pathname !== "/") {
            router.push(`/?tab=${tabId}`, { scroll: false });
          } else {
            const p = new URLSearchParams(window.location.search);
            p.set("tab", tabId);
            window.history.replaceState(window.history.state, "", `?${p.toString()}`);
          }
        });
      } else if (setFilterModalOpen) {
        setFilterModalOpen(true);
      }
      return;
    }

    if (isTabLocked(tabId)) {
      setIsRestrictionModalOpen(true);
      return;
    }

    // Close mobile drawer when a tab is selected
    setMobileSidebarOpen(false);

    if (tabId === activeTab && pathname === "/") return;
    // If not on home page, navigate home first, then set tab
    if (pathname !== "/") {
      setActiveTab(tabId);
      router.push(tabId === "classes" ? `/` : `/?tab=${tabId}`, { scroll: false });
      return;
    }
    // On home page: instant store update + sync URL without triggering re-render
    setActiveTab(tabId);
    const p = new URLSearchParams(window.location.search);
    if (tabId === "classes") {
      p.delete("tab");
    } else {
      p.set("tab", tabId);
    }
    const qs = p.toString();
    const targetUrl = qs ? `?${qs}` : window.location.pathname;
    window.history.replaceState(window.history.state, "", targetUrl);
  };

  const handleConfirmSwitch = () => {
    setIsRestrictionModalOpen(false);
    if (setFilterModalOpen) {
      setFilterModalOpen(true);
    }
  };

  return (
    <div className="flex flex-col w-full text-[#3E3524] select-none">
      {/* Dynamic Font Loading for Baloo 2 */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700;800&family=Nunito:wght@400;600;700;800&display=swap" rel="stylesheet" />

      <style>{`
        /* Scoped styles with hex codes directly to match user html exactly */
        .cefr-redesign-section-label {
          font-family: 'Baloo 2', 'Nunito', sans-serif;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: .06em;
          color: #8C826D;
          text-transform: uppercase;
          padding: 0 2px;
          margin-bottom: 8px;
        }

        .cefr-redesign-tile-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8px;
        }

        .cefr-redesign-tile {
          padding: 12px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          border: 2px solid transparent;
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          cursor: pointer;
          border-radius: 20px 14px 20px 16px;
          position: relative;
        }

        .cefr-redesign-tile:nth-child(odd):hover {
          transform: scale(1.05) rotate(-1.5deg);
          box-shadow: 0 8px 18px rgba(62, 53, 36, 0.1);
        }

        .cefr-redesign-tile:nth-child(even):hover {
          transform: scale(1.05) rotate(1.5deg);
          box-shadow: 0 8px 18px rgba(62, 53, 36, 0.1);
        }

        .cefr-redesign-tile:active {
          transform: scale(0.98);
        }

        /* Micro-interaction Keyframes */
        @keyframes book-shake {
          0%, 100% { transform: rotate(0); }
          25% { transform: rotate(-7deg); }
          75% { transform: rotate(7deg); }
        }
        @keyframes flash-flip-anim {
          0%, 100% { transform: rotate(0) scale(1); }
          50% { transform: rotate(12deg) scale(1.12); }
        }
        @keyframes wiggle-gamepad {
          0%, 100% { transform: rotate(0); }
          25% { transform: rotate(-10deg) scale(1.1); }
          75% { transform: rotate(10deg) scale(1.1); }
        }
        @keyframes pencil-write-anim {
          0%, 100% { transform: translate(0, 0) rotate(0); }
          50% { transform: translate(3px, -3px) rotate(12deg); }
        }
        @keyframes book-float-anim {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }

        /* Micro-interactions applied on hover */
        .cefr-redesign-tile.lessons:hover .cefr-redesign-tile-icon svg,
        .cefr-redesign-tile.lessons:hover .cefr-redesign-tile-icon .material-symbols-rounded {
          animation: book-shake 0.6s ease-in-out infinite;
        }
        .cefr-redesign-tile.flash:hover .cefr-redesign-tile-icon svg,
        .cefr-redesign-tile.flash:hover .cefr-redesign-tile-icon .material-symbols-rounded {
          animation: flash-flip-anim 0.6s ease-in-out infinite;
        }
        .cefr-redesign-tile.games:hover .cefr-redesign-tile-icon svg,
        .cefr-redesign-tile.games:hover .cefr-redesign-tile-icon .material-symbols-rounded {
          animation: wiggle-gamepad 0.5s ease-in-out infinite;
        }
        .cefr-redesign-tile.exercise:hover .cefr-redesign-tile-icon svg,
        .cefr-redesign-tile.exercise:hover .cefr-redesign-tile-icon .material-symbols-rounded {
          animation: pencil-write-anim 0.6s ease-in-out infinite;
        }
        .cefr-redesign-tile.story:hover .cefr-redesign-tile-icon svg,
        .cefr-redesign-tile.story:hover .cefr-redesign-tile-icon .material-symbols-rounded {
          animation: book-float-anim 0.8s ease-in-out infinite;
        }
        @keyframes cap-bounce {
          0%, 100% { transform: translateY(0) rotate(0); }
          50% { transform: translateY(-4px) rotate(-6deg); }
        }
        .cefr-redesign-tile.classes:hover .cefr-redesign-tile-icon svg,
        .cefr-redesign-tile.classes:hover .cefr-redesign-tile-icon .material-symbols-rounded {
          animation: cap-bounce 0.6s ease-in-out infinite;
        }
        .cefr-redesign-tile.phonics:hover .cefr-redesign-tile-icon svg {
          animation: flash-flip-anim 0.6s ease-in-out infinite;
        }

        .cefr-redesign-tile-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
        }

        .cefr-redesign-tile-icon {
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: transparent !important;
          box-shadow: none !important;
        }
 
        .cefr-redesign-tile-icon .material-symbols-rounded {
          font-size: 26px !important;
        }

        .cefr-redesign-tile-label {
          font-family: 'Baloo 2', 'Nunito', sans-serif;
          font-weight: 800;
          font-size: 15px;
          margin-top: 2px;
        }

        /* Individual Pastel Frame colors and matching text colors */
        .cefr-redesign-tile.lessons { background: #C4EFE0 !important; }
        .cefr-redesign-tile.lessons .cefr-redesign-tile-icon { color: #0B7A58; }
        .cefr-redesign-tile.lessons .cefr-redesign-tile-label { color: #0B7A58; }
        .cefr-redesign-tile.lessons.active { border-color: #0B7A58; box-shadow: 0 0 10px rgba(11, 122, 88, 0.2); }

        .cefr-redesign-tile.flash { background: #DFD7FC !important; }
        .cefr-redesign-tile.flash .cefr-redesign-tile-icon { color: #7B5CFA; }
        .cefr-redesign-tile.flash .cefr-redesign-tile-label { color: #5A3EDB; }
        .cefr-redesign-tile.flash.active { border-color: #7B5CFA; box-shadow: 0 0 10px rgba(123, 92, 250, 0.2); }

        .cefr-redesign-tile.games { background: #FCD5DF !important; }
        .cefr-redesign-tile.games .cefr-redesign-tile-icon { color: #FF6F96; }
        .cefr-redesign-tile.games .cefr-redesign-tile-label { color: #D9436C; }
        .cefr-redesign-tile.games.active { border-color: #FF6F96; box-shadow: 0 0 10px rgba(255, 111, 150, 0.2); }

        .cefr-redesign-tile.exercise { background: #CFE9FC !important; }
        .cefr-redesign-tile.exercise .cefr-redesign-tile-icon { color: #3FA9F5; }
        .cefr-redesign-tile.exercise .cefr-redesign-tile-label { color: #1C7FC2; }
        .cefr-redesign-tile.exercise.active { border-color: #3FA9F5; box-shadow: 0 0 10px rgba(63, 169, 245, 0.2); }

        .cefr-redesign-tile.story { background: #FFE0CC !important; }
        .cefr-redesign-tile.story .cefr-redesign-tile-icon { color: #E26D33; }
        .cefr-redesign-tile.story .cefr-redesign-tile-label { color: #E26D33; }
        .cefr-redesign-tile.story.active { border-color: #E26D33; box-shadow: 0 0 10px rgba(226, 109, 51, 0.25); }

        .cefr-redesign-tile.classes { background: #FFF3D6 !important; }
        .cefr-redesign-tile.classes .cefr-redesign-tile-icon { color: #E58A1F; }
        .cefr-redesign-tile.classes .cefr-redesign-tile-label { color: #C26C08; }
        .cefr-redesign-tile.classes.active { border-color: #E58A1F; box-shadow: 0 0 10px rgba(229, 138, 31, 0.25); }

        .cefr-redesign-tile.phonics {
          background: linear-gradient(135deg, #FFD8BF 0%, #FFC9DD 100%) !important;
        }
        .cefr-redesign-tile.phonics .cefr-redesign-tile-icon { color: #E11D48; }
        .cefr-redesign-tile.phonics .cefr-redesign-tile-label { color: #C23319; }
        .cefr-redesign-tile.phonics.active {
          border-color: #F43F5E;
          box-shadow: 0 0 10px rgba(244, 63, 94, 0.25);
        }

        /* Locked Tile Overlay Styles */
        .cefr-redesign-tile.locked-tile {
          opacity: 0.82;
        }

        /* dolbot cta button - Modern Glassmorphism */
        @keyframes robot-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }

        .cefr-redesign-dolbot-btn {
          display: flex;
          align-items: center;
          gap: 10px;
          background: linear-gradient(135deg, rgba(123, 92, 250, 0.85), rgba(90, 62, 219, 0.95)) !important;
          color: #FFFFFF !important;
          border-radius: 16px;
          padding: 13px 14px;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.2) !important;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.25);
        }

        .cefr-redesign-dolbot-btn:hover {
          transform: translateY(-3px);
          background: linear-gradient(135deg, rgba(123, 92, 250, 0.95), rgba(255, 111, 150, 0.95)) !important;
          box-shadow: 0 6px 14px rgba(0, 0, 0, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.35);
        }

        .cefr-redesign-dolbot-btn:hover svg,
        .cefr-redesign-dolbot-btn:hover .material-symbols-rounded {
          animation: robot-float 1s ease-in-out infinite;
        }

        .cefr-redesign-dolbot-btn:active {
          transform: translateY(-1px);
        }

        .cefr-redesign-dolbot-btn .material-symbols-rounded,
        .cefr-redesign-dolbot-btn svg {
          font-size: 20px !important;
          color: #FFFFFF !important;
          transition: transform 0.3s ease;
        }

        .cefr-redesign-dolbot-text {
          font-family: 'Baloo 2', 'Nunito', sans-serif;
          font-weight: 700;
          font-size: 14px;
          color: #FFFFFF !important;
        }

        .cefr-redesign-dolbot-badge {
          margin-left: auto;
          background: rgba(255, 255, 255, 0.25) !important;
          border: 1px solid rgba(255, 255, 255, 0.3);
          font-size: 10px;
          font-weight: 800;
          padding: 2px 7px;
          border-radius: 999px;
          letter-spacing: .03em;
          color: #FFFFFF !important;
        }

        /* Ensure material symbols rounded render properly */
        .material-symbols-rounded {
          font-family: 'Material Symbols Rounded' !important;
          font-weight: normal;
          font-style: normal;
          font-size: 24px;
          line-height: 1;
          letter-spacing: normal;
          text-transform: none;
          display: inline-block;
          white-space: nowrap;
          word-wrap: normal;
          direction: ltr;
          -webkit-font-smoothing: antialiased;
        }
      `}</style>

      {/* Container wrapper (no overflow clipping) */}
      <div className="flex flex-col gap-4 mt-1">
        {/* Luyện tập nhanh section */}
        <div>
          <p className="cefr-redesign-section-label">
            {locale === "vi" ? "Luyện tập nhanh" : "Quick Practice"}
          </p>
          <div className="cefr-redesign-tile-grid">
            {/* Classes (Lớp học) - First */}
            <div
              onClick={() => handleSelectTab("classes")}
              onMouseEnter={prefetchClasses}
              className={`cefr-redesign-tile classes ${activeTab === "classes" ? "active" : ""}`}
            >
              <div className="cefr-redesign-tile-top">
                <div className="cefr-redesign-tile-icon">
                  <GraduationCap className="w-[26px] h-[26px] stroke-[2.3]" />
                </div>
              </div>
              <p className="cefr-redesign-tile-label">
                {locale === "vi" ? "Lớp học" : "Class"}
              </p>
            </div>

            {/* Games */}
            <div
              onClick={() => handleSelectTab("games")}
              className={`cefr-redesign-tile games ${activeTab === "games" ? "active" : ""}`}
            >
              <div className="cefr-redesign-tile-top">
                <div className="cefr-redesign-tile-icon">
                  <Gamepad2 className="w-[26px] h-[26px] stroke-[2.3]" />
                </div>
              </div>
              <p className="cefr-redesign-tile-label">
                {locale === "vi" ? "Trò chơi" : "Games"}
              </p>
            </div>

            {/* Flashcards */}
            <div
              onClick={() => handleSelectTab("flashcards")}
              className={`cefr-redesign-tile flash ${activeTab === "flashcards" ? "active" : ""}`}
            >
              <div className="cefr-redesign-tile-top">
                <div className="cefr-redesign-tile-icon">
                  <Layers className="w-[26px] h-[26px] stroke-[2.3]" />
                </div>
              </div>
              <p className="cefr-redesign-tile-label">
                {locale === "vi" ? "Flashcards" : "Flashcards"}
              </p>
            </div>

            {/* Lessons (Reading) */}
            <div
              onClick={() => handleSelectTab("lessons")}
              className={`cefr-redesign-tile lessons ${activeTab === "lessons" ? "active" : ""} ${isTabLocked("lessons") ? "locked-tile" : ""}`}
            >
              <div className="cefr-redesign-tile-top">
                <div className="cefr-redesign-tile-icon">
                  <BookOpen className="w-[26px] h-[26px] stroke-[2.3]" />
                </div>
                {isTabLocked("lessons") && (
                  <div className="p-1 rounded-lg bg-white/80 dark:bg-slate-900/80 text-amber-600 shadow-xs border border-amber-300/50">
                    <Lock className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                )}
              </div>
              <p className="cefr-redesign-tile-label">
                {locale === "vi" ? "Bài đọc" : "Reading"}
              </p>
            </div>

            {/* Exercises (Grammar) */}
            <div
              onClick={() => handleSelectTab("exercises")}
              className={`cefr-redesign-tile exercise ${activeTab === "exercises" ? "active" : ""} ${isTabLocked("exercises") ? "locked-tile" : ""}`}
            >
              <div className="cefr-redesign-tile-top">
                <div className="cefr-redesign-tile-icon">
                  <CircleHelp className="w-[26px] h-[26px] stroke-[2.3]" />
                </div>
                {isTabLocked("exercises") && (
                  <div className="p-1 rounded-lg bg-white/80 dark:bg-slate-900/80 text-amber-600 shadow-xs border border-amber-300/50">
                    <Lock className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                )}
              </div>
              <p className="cefr-redesign-tile-label">
                {locale === "vi" ? "Ngữ pháp" : "Grammar"}
              </p>
            </div>

            {/* Shadowing by Books */}
            <button
              onClick={() => handleSelectTab("shadowing")}
              className={`cefr-redesign-tile story decoration-transparent text-inherit text-left ${activeTab === "shadowing" && pathname === "/" ? " active" : ""} ${isTabLocked("shadowing") ? "locked-tile" : ""}`}
            >
              <div className="cefr-redesign-tile-top">
                <div className="cefr-redesign-tile-icon">
                  <BookOpenText className="w-[26px] h-[26px] stroke-[2.3]" />
                </div>
                {isTabLocked("shadowing") && (
                  <div className="p-1 rounded-lg bg-white/80 dark:bg-slate-900/80 text-amber-600 shadow-xs border border-amber-300/50">
                    <Lock className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                )}
              </div>
              <p className="cefr-redesign-tile-label">
                {locale === "vi" ? "Shadowing by Books" : "Shadowing by Books"}
              </p>
            </button>

            {/* Phonics Adventure Portal (7th 1x1 Tile) */}
            <Link
              href="/phonics"
              prefetch={true}
              className={`cefr-redesign-tile phonics decoration-transparent text-inherit text-left ${pathname === "/phonics" ? "active" : ""}`}
            >
              <div className="cefr-redesign-tile-top">
                <div className="cefr-redesign-tile-icon">
                  <Sparkles className="w-[26px] h-[26px] stroke-[2.3]" />
                </div>
                <span className="px-1.5 py-0.5 rounded-full bg-white/80 text-[10px] font-black text-rose-600 shadow-2xs">
                  {locale === "vi" ? "Mới" : "New"}
                </span>
              </div>
              <p className="cefr-redesign-tile-label">
                Phonics
              </p>
            </Link>
          </div>
        </div>

        {/* Dolbot Chat button */}
        <Link href="/student/game/robot-chat" className="decoration-transparent text-inherit">
          <div className="cefr-redesign-dolbot-btn">
            <Bot className="w-5 h-5 shrink-0 text-white" />
            <span className="cefr-redesign-dolbot-text">
              {locale === "vi" ? "Chat với Dolbot" : "Chat with Dolbot"}
            </span>
            <span className="cefr-redesign-dolbot-badge">AI</span>
          </div>
        </Link>

        {/* Sidebar Bottom Widget for Guest / Unauthenticated users */}
        {!session?.user && (
          <button
            type="button"
            suppressHydrationWarning
            onClick={() => setFilterModalOpen && setFilterModalOpen(true)}
            className="mt-3.5 w-full p-3 rounded-2xl bg-gradient-to-r from-amber-100/90 via-orange-50/80 to-amber-50/60 dark:from-slate-800 dark:to-slate-800/80 border-2 border-amber-200/80 dark:border-amber-500/30 hover:border-amber-400 dark:hover:border-amber-400 transition-all text-left flex items-center justify-between group cursor-pointer shadow-xs hover:shadow-md hover:-translate-y-0.5 active:translate-y-0"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-amber-400 shadow-sm shrink-0 bg-white dark:bg-slate-700">
                <img
                  src={
                    (studyAgeGroup.toLowerCase().includes("kindergarten") || studyAgeGroup === "kids-2-5")
                      ? "https://media.dolcake.com/images/avatars/kid.png"
                      : studyAgeGroup.toLowerCase().includes("teen")
                      ? "https://media.dolcake.com/images/avatars/teen.png"
                      : studyAgeGroup.toLowerCase().includes("kid")
                      ? "https://media.dolcake.com/images/avatars/kid.png"
                      : "https://media.dolcake.com/images/avatars/adult.png"
                  }
                  alt="Age Avatar"
                  suppressHydrationWarning
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[10px] font-black uppercase tracking-wider text-amber-800/70 dark:text-amber-300">
                  {locale === "vi" ? "Lứa tuổi học tập" : "Age Profile"}
                </span>
                <span suppressHydrationWarning className="text-xs font-black text-slate-800 dark:text-slate-100 truncate">
                  {(studyAgeGroup === "kindergarten" || studyAgeGroup === "kindergarden")
                    ? "< 6 years"
                    : studyAgeGroup
                    ? studyAgeGroup
                    : (locale === "vi" ? "Learner" : "Learner")}
                </span>
              </div>
            </div>
            <div className="w-7 h-7 rounded-full bg-amber-400/20 text-amber-700 dark:text-amber-300 flex items-center justify-center group-hover:bg-amber-500 group-hover:text-white transition-all shrink-0">
              <Pencil className="w-3.5 h-3.5" />
            </div>
          </button>
        )}
      </div>

      {/* Age Group Restriction Modal */}
      <AgeGroupRestrictionModal
        isOpen={isRestrictionModalOpen}
        onClose={() => setIsRestrictionModalOpen(false)}
        onConfirmSwitch={handleConfirmSwitch}
      />
    </div>
  );
}

