import {
  lazy,
  Suspense,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
} from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { enUS, ja, pt } from "date-fns/locale";
import {
  motion,
  useReducedMotion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowUp,
  ArrowUpRight,
  CalendarDays,
  Mail,
  Menu,
  Moon,
  Sun,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import {
  Link,
  Route,
  Switch,
  Router as WouterRouter,
  useLocation,
} from "wouter";
import { ErrorBoundary } from "@/components/error-boundary";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverAnchor,
  PopoverContent,
} from "@/components/ui/popover";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import ModelPage from "@/pages/model";

import {
  archiveProjects,
  featuredProjects,
  getSeries,
  localized,
  projects,
  series,
  seriesEpisodes,
  type Project,
  type Series,
} from "@/data/projects";
import { languageOptions, LanguageProvider, useLanguage } from "@/lib/i18n";
import { ThemeProvider, useTheme } from "@/lib/theme";
import { trackPageView } from "@/lib/track";

const AnalyticsPage = lazy(() => import("@/pages/analytics"));
const DescomplicadoPage = lazy(() => import("@/pages/descomplicado"));
import "@/index.css";

const queryClient = new QueryClient();
type Filter = "ALL" | "MOTION DESIGN" | "VIDEO EDITING";
type ContactField =
  | "name"
  | "email"
  | "project"
  | "clientType"
  | "service"
  | "budget"
  | "deadline"
  | "deadlineDate"
  | "reference"
  | "message";
type ContactFieldErrors = Partial<Record<ContactField, string>>;

const VOLUME_STORAGE_KEY = "gio-portfolio-volume";
const DEFAULT_VOLUME = 0.3;

function getStoredVolume() {
  if (typeof window === "undefined") return DEFAULT_VOLUME;
  const saved = Number.parseFloat(
    window.localStorage.getItem(VOLUME_STORAGE_KEY) ?? "",
  );
  return Number.isFinite(saved)
    ? Math.min(1, Math.max(0, saved))
    : DEFAULT_VOLUME;
}

// keeps only a handful of videos decoding at once so weaker devices don't choke
const MAX_CONCURRENT_VIDEOS = 4;
const activeVideos: HTMLVideoElement[] = [];
const waitingVideos: HTMLVideoElement[] = [];

function requestVideoPlayback(video: HTMLVideoElement) {
  if (activeVideos.includes(video)) {
    // already active, just bump it to most-recently-used
    activeVideos.splice(activeVideos.indexOf(video), 1);
    activeVideos.push(video);
    void video.play().catch(() => undefined);
    return;
  }
  const waitingIndex = waitingVideos.indexOf(video);
  if (waitingIndex !== -1) waitingVideos.splice(waitingIndex, 1);
  if (activeVideos.length >= MAX_CONCURRENT_VIDEOS) {
    // don't pause a video that's still on screen with nothing to wake it back up later,
    // just queue it so it plays as soon as a slot frees
    waitingVideos.push(video);
    return;
  }
  activeVideos.push(video);
  void video.play().catch(() => undefined);
}

function releaseVideoPlayback(video: HTMLVideoElement) {
  const activeIndex = activeVideos.indexOf(video);
  if (activeIndex !== -1) activeVideos.splice(activeIndex, 1);
  const waitingIndex = waitingVideos.indexOf(video);
  if (waitingIndex !== -1) waitingVideos.splice(waitingIndex, 1);
  video.pause();
  const next = waitingVideos.shift();
  if (next) {
    activeVideos.push(next);
    void next.play().catch(() => undefined);
  }
}

function isVerticalAspectRatio(aspectRatio: string) {
  const [width, height] = aspectRatio.split("/").map(Number);
  return Boolean(width) && Boolean(height) && width < height;
}

function normalizeTargetDate(value: string) {
  if (!value) return "";
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value);
  if (!match) return null;

  const [, dayText, monthText, yearText] = match;
  const day = Number(dayText);
  const month = Number(monthText);
  const year = Number(yearText);
  const date = new Date(0);
  date.setUTCHours(0, 0, 0, 0);
  date.setUTCFullYear(year, month - 1, day);
  if (
    year < 1000 ||
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return null;
  }

  return `${yearText}-${monthText}-${dayText}`;
}

function isFutureTargetDate(value: string) {
  const today = new Date();
  const todayText = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  return value > todayText;
}

function getTomorrowDate() {
  const tomorrow = new Date();
  tomorrow.setHours(0, 0, 0, 0);
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow;
}

function parseTargetDate(value: string) {
  const normalized = normalizeTargetDate(value);
  if (!normalized) return undefined;
  const [year, month, day] = normalized.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function formatTargetDate(date: Date) {
  return `${String(date.getDate()).padStart(2, "0")}/${String(date.getMonth() + 1).padStart(2, "0")}/${date.getFullYear()}`;
}

function formatTargetDateInput(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 8);
  if (digits.length < 2) return digits;
  if (digits.length === 2) return `${digits}/`;
  if (digits.length < 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  if (digits.length === 4) return `${digits.slice(0, 2)}/${digits.slice(2)}/`;
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
}

function PageTransition({ active }: { active: boolean }) {
  return (
    <div
      className={`page-transition ${active ? "is-active" : ""}`}
      aria-hidden="true"
    />
  );
}

function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);

  useEffect(() => {
    const pointerQuery = window.matchMedia("(pointer: coarse)");
    if (pointerQuery.matches || !cursorRef.current) return;

    const cursor = cursorRef.current;
    document.documentElement.classList.add("has-custom-cursor");

    const handleMove = (event: PointerEvent) => {
      cursor.style.left = `${event.clientX}px`;
      cursor.style.top = `${event.clientY}px`;
      setVisible(true);
      setInteractive(
        event.target instanceof Element &&
          Boolean(
            event.target.closest("a, button, [data-cursor='interactive']"),
          ),
      );
    };
    const handleLeave = () => setVisible(false);

    document.addEventListener("pointermove", handleMove);
    document.documentElement.addEventListener("mouseleave", handleLeave);
    return () => {
      document.removeEventListener("pointermove", handleMove);
      document.documentElement.removeEventListener("mouseleave", handleLeave);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className={`site-cursor ${visible ? "is-visible" : ""} ${interactive ? "is-interactive" : ""}`}
      aria-hidden="true"
    >
      <svg
        className="site-cursor-pointer"
        viewBox="0 0 18 22"
        aria-hidden="true"
      >
        <path
          d="M2 1.5v18l4.7-4.4 3.2 5.5 2.2-1.3-3.2-5.5h6.1L2 1.5Z"
          fill="currentColor"
          stroke="hsl(var(--background))"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: 0.8,
        delay: delay * 0.16,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [location] = useLocation();
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const links = [
    { href: "/work", label: t.nav.work, testId: "work" },
    { href: "/about", label: t.nav.about, testId: "about" },
    { href: "/contact", label: t.nav.contact, testId: "contact" },
  ];
  return (
    <header className="site-header" data-testid="site-header">
      <div className="header-inner">
        <Link href="/" className="wordmark" data-testid="link-home">
          {location !== "/" && (
            <ArrowLeft size={14} strokeWidth={1.8} aria-hidden="true" />
          )}
          <span className="wordmark-name">Gio</span>
        </Link>
        <div className="header-actions">
          <nav className="desktop-nav" aria-label={t.navigation.primary}>
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`nav-link ${location === link.href ? "is-current" : ""}`}
                data-testid={`link-${link.testId}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div
            className="language-switcher"
            role="group"
            aria-label={t.navigation.language}
          >
            {languageOptions.map((option) => (
              <button
                type="button"
                key={option.code}
                className={`language-button ${language === option.code ? "is-active" : ""}`}
                onClick={() => setLanguage(option.code)}
                aria-pressed={language === option.code}
                data-testid={`language-${option.code}`}
              >
                {option.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? t.navigation.lightMode : t.navigation.darkMode
            }
            data-testid="button-theme-toggle"
          >
            {theme === "dark" ? (
              <Sun size={16} strokeWidth={1.4} />
            ) : (
              <Moon size={16} strokeWidth={1.4} />
            )}
          </button>
          <button
            type="button"
            className="menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? t.navigation.close : t.navigation.open}
            aria-expanded={menuOpen}
            data-testid="button-mobile-menu"
          >
            {menuOpen ? (
              <X size={17} strokeWidth={1.4} />
            ) : (
              <Menu size={17} strokeWidth={1.4} />
            )}
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav className="mobile-nav" aria-label={t.navigation.mobile}>
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="mobile-nav-link"
              data-testid={`mobile-link-${link.testId}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="site-footer" data-testid="site-footer">
      <div className="footer-inner">
        <p className="footer-note">{t.footer.role}</p>
        <div className="footer-links">
          <a href="mailto:gio@lusonihongo.com" data-testid="link-footer-email">
            {t.footer.email}
          </a>
          <a
            href="https://www.instagram.com/it0na/"
            target="_blank"
            rel="noreferrer"
            data-testid="link-footer-instagram"
          >
            Instagram
          </a>
          <button
            type="button"
            className="back-to-top"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            data-testid="button-back-to-top"
          >
            <ArrowUp size={13} strokeWidth={1.4} />
            {t.footer.backToTop}
          </button>
          <span>© Gio. {t.footer.rights}</span>
        </div>
      </div>
    </footer>
  );
}

function Layout({ children }: { children: ReactNode }) {
  const [location, navigate] = useLocation();
  const [atPageEnd, setAtPageEnd] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    trackPageView(location);
  }, [location]);
  useEffect(() => {
    const handleNavigation = (event: globalThis.MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>("a[href]");
      if (!link || link.target === "_blank" || link.hasAttribute("download"))
        return;
      const url = new URL(link.href, window.location.href);
      if (
        url.origin !== window.location.origin ||
        url.pathname === window.location.pathname
      )
        return;
      event.preventDefault();
      const nextLocation = `${url.pathname}${url.search}${url.hash}`;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        navigate(nextLocation);
        return;
      }
      setIsTransitioning(true);
      const changeRoute = window.setTimeout(() => navigate(nextLocation), 430);
      const finishTransition = window.setTimeout(
        () => setIsTransitioning(false),
        900,
      );
      window.addEventListener(
        "beforeunload",
        () => {
          window.clearTimeout(changeRoute);
          window.clearTimeout(finishTransition);
        },
        { once: true },
      );
    };
    document.addEventListener("click", handleNavigation, true);
    return () => document.removeEventListener("click", handleNavigation, true);
  }, [location, navigate]);
  useEffect(() => {
    const updatePageEnd = () => {
      const remaining =
        document.documentElement.scrollHeight -
        window.innerHeight -
        window.scrollY;
      setAtPageEnd(remaining <= 24);
      setIsScrolled(window.scrollY > 24);
    };
    updatePageEnd();
    window.addEventListener("scroll", updatePageEnd, { passive: true });
    window.addEventListener("resize", updatePageEnd);
    return () => {
      window.removeEventListener("scroll", updatePageEnd);
      window.removeEventListener("resize", updatePageEnd);
    };
  }, []);
  return (
    <div
      className={`site-shell ${atPageEnd ? "is-at-page-end" : ""} ${isScrolled ? "is-scrolled" : ""}`}
    >
      <PageTransition active={isTransitioning} />
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

function MagneticLink({
  href,
  className,
  children,
  testId,
}: {
  href: string;
  className?: string;
  children: ReactNode;
  testId?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, { stiffness: 240, damping: 18, mass: 0.25 });
  const smoothY = useSpring(y, { stiffness: 240, damping: 18, mass: 0.25 });
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      className="magnetic-link-wrap"
      style={{ x: smoothX, y: smoothY }}
      onMouseMove={(event) => {
        if (prefersReducedMotion || !ref.current) return;
        const bounds = ref.current.getBoundingClientRect();
        x.set((event.clientX - bounds.left - bounds.width / 2) * 0.12);
        y.set((event.clientY - bounds.top - bounds.height / 2) * 0.12);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      <Link href={href} className={className} data-testid={testId}>
        {children}
      </Link>
    </motion.div>
  );
}

function PlaceholderVisual({ project }: { project: Project }) {
  const { t } = useLanguage();
  return (
    <div
      className="placeholder-visual"
      style={
        { "--project-index": projects.indexOf(project) + 1 } as CSSProperties
      }
    >
      <span className="placeholder-mark" aria-hidden="true">
        G / {String(projects.indexOf(project) + 1).padStart(2, "0")}
      </span>
      <span className="placeholder-label">{t.media.placeholder}</span>
      <span className="placeholder-ratio">
        {project.aspectRatio.replace("/", " : ")}
      </span>
    </div>
  );
}

function MediaVisual({
  project,
  showVideo = false,
  priority = false,
  isPaused = false,
  frameRatio,
  onOpen,
}: {
  project: Project;
  showVideo?: boolean;
  priority?: boolean;
  isPaused?: boolean;
  frameRatio?: string;
  onOpen: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaFrameRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [shouldPlay, setShouldPlay] = useState(false);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [volume, setVolume] = useState(getStoredVolume);
  const isCoarsePointer = useRef(
    typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches,
  ).current;
  const prefersReducedMotion = useReducedMotion();
  const parallaxX = useMotionValue(0);
  const parallaxY = useMotionValue(0);
  const mediaScale = useMotionValue(1);
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const smoothX = useSpring(parallaxX, {
    stiffness: 180,
    damping: 24,
    mass: 0.45,
  });
  const smoothY = useSpring(parallaxY, {
    stiffness: 180,
    damping: 24,
    mass: 0.45,
  });
  const smoothScale = useSpring(mediaScale, {
    stiffness: 180,
    damping: 24,
    mass: 0.45,
  });
  const smoothTiltX = useSpring(tiltX, {
    stiffness: 180,
    damping: 24,
    mass: 0.45,
  });
  const smoothTiltY = useSpring(tiltY, {
    stiffness: 180,
    damping: 24,
    mass: 0.45,
  });
  const { t, language } = useLanguage();
  const projectTitle = localized(project.title, language);
  const handleMediaMove = (event: MouseEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty("--pointer-x", `${(x + 0.5) * 100}%`);
    event.currentTarget.style.setProperty("--pointer-y", `${(y + 0.5) * 100}%`);
    if (!prefersReducedMotion) {
      parallaxX.set(x * -20);
      parallaxY.set(y * -20);
      tiltX.set(y * -3.5);
      tiltY.set(x * 3.5);
    }
  };
  const resetMediaMotion = () => {
    parallaxX.set(0);
    parallaxY.set(0);
    tiltX.set(0);
    tiltY.set(0);
    mediaScale.set(1);
  };
  const toggleAudio = () => {
    const video = videoRef.current;
    const nextMutedState = !isMuted;
    if (video && !nextMutedState) {
      window.dispatchEvent(
        new CustomEvent<HTMLVideoElement>("portfolio:video-audio", {
          detail: video,
        }),
      );
    }
    setIsMuted(nextMutedState);
  };
  const handleVolumeChange = (event: ChangeEvent<HTMLInputElement>) => {
    const nextVolume = Number(event.target.value);
    setVolume(nextVolume);
    window.localStorage.setItem(VOLUME_STORAGE_KEY, String(nextVolume));
    window.dispatchEvent(
      new CustomEvent<number>("portfolio:video-volume", { detail: nextVolume }),
    );
  };
  useEffect(() => {
    const frame = mediaFrameRef.current;
    if (!frame || !project.loopUrl) return;
    const loadObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setShouldLoad(true);
      },
      {
        threshold: 0,
        rootMargin: priority ? "1500px 0px" : "1000px 0px",
      },
    );
    loadObserver.observe(frame);
    return () => loadObserver.disconnect();
  }, [priority, project.loopUrl]);
  useEffect(() => {
    const frame = mediaFrameRef.current;
    if (!frame || !project.loopUrl) return;
    const playObserver = new IntersectionObserver(
      ([entry]) => {
        const shouldPlayVideo =
          entry.isIntersecting && entry.intersectionRatio >= 0.3;
        const shouldStartVideo =
          shouldPlayVideo && !prefersReducedMotion && !isPaused;
        setShouldPlay(shouldStartVideo);
        if (shouldStartVideo) {
          if (videoRef.current) {
            requestVideoPlayback(videoRef.current);
          }
        } else if (videoRef.current) {
          releaseVideoPlayback(videoRef.current);
        }
      },
      { threshold: [0, 0.3], rootMargin: "0px 0px -10% 0px" },
    );
    playObserver.observe(frame);
    return () => {
      playObserver.disconnect();
      if (videoRef.current) releaseVideoPlayback(videoRef.current);
    };
  }, [project.loopUrl, prefersReducedMotion, isPaused]);
  useEffect(() => {
    if (isPaused && videoRef.current) {
      setShouldPlay(false);
      releaseVideoPlayback(videoRef.current);
    }
  }, [isPaused]);
  useEffect(() => {
    const handleOtherVideoAudio = (event: Event) => {
      const activeVideo = (event as CustomEvent<HTMLVideoElement>).detail;
      if (activeVideo !== videoRef.current) {
        if (videoRef.current) videoRef.current.muted = true;
        setIsMuted(true);
      }
    };
    window.addEventListener("portfolio:video-audio", handleOtherVideoAudio);
    return () =>
      window.removeEventListener(
        "portfolio:video-audio",
        handleOtherVideoAudio,
      );
  }, []);
  useEffect(() => {
    const handleVolumeSync = (event: Event) => {
      setVolume((event as CustomEvent<number>).detail);
    };
    window.addEventListener("portfolio:video-volume", handleVolumeSync);
    return () =>
      window.removeEventListener("portfolio:video-volume", handleVolumeSync);
  }, []);
  useEffect(() => {
    if (videoRef.current) videoRef.current.volume = volume;
  }, [volume, shouldLoad]);
  return (
    <motion.div
      ref={mediaFrameRef}
      className={`media-frame ${isVerticalAspectRatio(frameRatio ?? project.aspectRatio) ? "is-vertical" : ""}`}
      style={{
        aspectRatio: frameRatio ?? project.aspectRatio,
        rotateX: smoothTiltX,
        rotateY: smoothTiltY,
        transformPerspective: 900,
      }}
      data-testid={`media-${project.slug}`}
      initial={{ opacity: 0, scale: 0.96, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      whileHover={isCoarsePointer ? undefined : { scale: 1.025, y: -8 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={isCoarsePointer ? undefined : handleMediaMove}
      onMouseEnter={
        isCoarsePointer
          ? undefined
          : () => {
              if (!prefersReducedMotion) mediaScale.set(1.045);
            }
      }
      onMouseLeave={isCoarsePointer ? undefined : resetMediaMotion}
    >
      {project.loopUrl && shouldLoad ? (
        <>
          <motion.video
            ref={videoRef}
            className="media-content media-video"
            style={{ x: smoothX, y: smoothY, scale: smoothScale }}
            src={project.loopUrl}
            poster={project.thumbnail || undefined}
            muted={isMuted}
            autoPlay={shouldPlay && !prefersReducedMotion}
            loop
            playsInline
            preload="metadata"
            onLoadedData={() => setIsVideoReady(true)}
            aria-label={`${projectTitle} ${t.project.videoPreview}`}
          />
          {!isVideoReady && project.thumbnail && (
            <motion.img
              className="media-content video-poster is-buffering"
              src={project.thumbnail}
              alt={`${projectTitle} ${t.project.thumbnail}`}
              decoding="async"
              fetchPriority={priority ? "high" : "auto"}
              aria-hidden="true"
            />
          )}
        </>
      ) : project.loopUrl && project.thumbnail ? (
        <motion.img
          className="media-content video-poster"
          src={project.thumbnail}
          alt={`${projectTitle} ${t.project.thumbnail}`}
          loading="eager"
          decoding="async"
          fetchPriority={priority ? "high" : "auto"}
        />
      ) : project.thumbnail ? (
        <motion.img
          className="media-content"
          style={{ x: smoothX, y: smoothY, scale: smoothScale }}
          src={project.thumbnail}
          alt={`${projectTitle} ${t.project.thumbnail}`}
          loading="eager"
          decoding="async"
        />
      ) : (
        <PlaceholderVisual project={project} />
      )}
      <DialogTrigger asChild>
        <button
          type="button"
          className="project-detail-trigger"
          aria-label={`${projectTitle}: ${t.project.openDetails}`}
          onClick={onOpen}
        >
          <span className="sr-only">{t.project.openDetails}</span>
        </button>
      </DialogTrigger>
      {showVideo && project.loopUrl && shouldLoad && (
        <>
          {!isMuted && (
            <input
              type="range"
              className="volume-slider"
              min={0}
              max={1}
              step={0.05}
              value={volume}
              aria-label="Video volume"
              onClick={(event) => event.stopPropagation()}
              onChange={handleVolumeChange}
            />
          )}
          <button
            type="button"
            className="sound-toggle"
            aria-label={isMuted ? "Turn sound on" : "Mute video"}
            title={isMuted ? "Turn sound on" : "Mute video"}
            onClick={(event) => {
              event.stopPropagation();
              toggleAudio();
            }}
          >
            {isMuted ? <VolumeX size={12} /> : <Volume2 size={12} />}
          </button>
        </>
      )}
    </motion.div>
  );
}

function ProjectCard({
  project,
  index = 0,
  isPaused,
  onOpen,
  size = "small",
}: {
  project: Project;
  index?: number;
  isPaused: boolean;
  onOpen: () => void;
  size?: "lead" | "small";
}) {
  const { t, language } = useLanguage();
  const categoryLabel =
    project.category === "MOTION DESIGN" ? t.filters.motion : t.filters.editing;
  return (
    <Reveal
      delay={index}
      className={`project-card-wrap ${size === "lead" ? "is-lead" : ""}`}
    >
      <div className="project-card" data-testid={`card-project-${project.slug}`}>
        <MediaVisual
          project={project}
          showVideo
          priority={index < 2}
          isPaused={isPaused}
          onOpen={onOpen}
          frameRatio={size === "lead" ? "1 / 1" : "4 / 3"}
        />
        <div className="card-caption">
          <div className="card-caption-text">
            <h3 className="card-title">{localized(project.title, language)}</h3>
            <p className="card-meta">
              {project.client ? `${project.client} · ` : ""}
              {categoryLabel} · {project.duration}
            </p>
          </div>
          <span className="card-index">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
      </div>
    </Reveal>
  );
}

function SeriesBand({ item }: { item: Series }) {
  const { t, language } = useLanguage();
  const episodes = seriesEpisodes(item.slug);
  const categoryLabel =
    item.category === "MOTION DESIGN" ? t.filters.motion : t.filters.editing;
  return (
    <Reveal className="series-band">
      <div className="series-band-copy">
        <Eyebrow>{t.home.seriesLabel}</Eyebrow>
        <h3 className="series-band-title">{localized(item.title, language)}</h3>
        <p className="series-band-text">{t.home.seriesIntro}</p>
        <p className="card-meta">
          {episodes.length} {t.home.episodesSuffix} · {categoryLabel}
        </p>
        <Link href="/work" className="text-link">
          {t.home.episodesLink} <ArrowUpRight size={13} strokeWidth={1.3} />
        </Link>
      </div>
      <ul className="series-strip">
        {episodes.slice(0, 5).map((episode, index) => (
          <li className="series-strip-item" key={episode.slug}>
            <img
              src={episode.thumbnail}
              alt={localized(episode.title, language)}
              loading="lazy"
              decoding="async"
            />
            <span>{String(index + 1).padStart(2, "0")}</span>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}

function FilterBar({
  filter,
  setFilter,
}: {
  filter: Filter;
  setFilter: (filter: Filter) => void;
}) {
  const { t } = useLanguage();
  const filterLabels: Record<Filter, string> = {
    ALL: t.filters.all,
    "MOTION DESIGN": t.filters.motion,
    "VIDEO EDITING": t.filters.editing,
  };
  return (
    <div
      className="filter-bar"
      role="group"
      aria-label={t.navigation.filterWork}
    >
      {(["ALL", "MOTION DESIGN", "VIDEO EDITING"] as Filter[]).map((item) => (
        <button
          type="button"
          key={item}
          className={`filter-button ${filter === item ? "is-active" : ""}`}
          onClick={() => setFilter(item)}
          aria-pressed={filter === item}
          data-testid={`filter-${item.toLowerCase().replaceAll(" ", "-")}`}
        >
          {filterLabels[item]}
        </button>
      ))}
    </div>
  );
}

function ProjectDetailDialog({ project }: { project: Project }) {
  const { t, language } = useLanguage();
  const [videoError, setVideoError] = useState(false);
  const title = localized(project.title, language);
  const description = localized(project.description, language);
  const category =
    project.category === "MOTION DESIGN" ? t.filters.motion : t.filters.editing;
  const seriesItem = getSeries(project.series);

  return (
    <DialogContent
      className="project-detail-dialog"
      unstyled
      closeLabel={t.project.close}
      overlayClassName="project-detail-overlay"
    >
      <div className="project-window-bar" aria-hidden="true">
        <span className="project-window-control is-yellow" />
        <span className="project-window-control is-green" />
        <span className="project-window-caption">{title}</span>
      </div>
      <div className="project-detail-layout">
        <div className="project-detail-media">
          <video
            className="project-detail-video"
            src={project.videoUrl}
            poster={project.thumbnail}
            controls
            loop
            playsInline
            preload="none"
            onError={() => setVideoError(true)}
            aria-label={`${title} ${t.project.videoPreview}`}
          />
          {videoError && (
            <p className="project-video-error" role="alert">
              {t.project.videoError}
            </p>
          )}
        </div>
        <aside className="project-detail-info">
          <p className="project-detail-category">{category}</p>
          <DialogTitle className="project-detail-title">{title}</DialogTitle>
          <p className="project-detail-meta">
            {project.duration} · {project.aspectRatio.replace("/", ":")}
            {project.client ? ` · ${project.client}` : ""}
          </p>
          <p className="project-detail-description">{description}</p>
          {project.link &&
            (project.link.external ? (
              <a
                className="project-detail-link"
                href={project.link.href}
                target="_blank"
                rel="noreferrer noopener"
              >
                {localized(project.link.label, language)}{" "}
                <ArrowUpRight size={14} strokeWidth={1.3} />
              </a>
            ) : (
              <Link className="project-detail-link" href={project.link.href}>
                {localized(project.link.label, language)}{" "}
                <ArrowUpRight size={14} strokeWidth={1.3} />
              </Link>
            ))}
          <dl className="project-detail-metadata">
            {seriesItem && (
              <div>
                <dt>{t.archive.seriesHeading}</dt>
                <dd>{localized(seriesItem.title, language)}</dd>
              </div>
            )}
            {project.software.length > 0 && (
              <div>
                <dt>{t.project.software}</dt>
                <dd>{project.software.join(", ")}</dd>
              </div>
            )}
          </dl>
        </aside>
      </div>
    </DialogContent>
  );
}

function ArchiveGrid({
  items,
  isPaused,
  onOpen,
}: {
  items: Project[];
  isPaused: boolean;
  onOpen: (project: Project) => void;
}) {
  return (
    <div className="archive-grid">
      {items.map((project, index) => (
        <ProjectCard
          key={project.slug}
          project={project}
          index={index}
          isPaused={isPaused}
          onOpen={() => onOpen(project)}
        />
      ))}
    </div>
  );
}

function Services() {
  const { t } = useLanguage();
  return (
    <section className="services-section" data-testid="section-services">
      <div className="page-width">
        <div className="section-heading">
          <div>
            <Eyebrow>{t.services.eyebrow}</Eyebrow>
            <h2 className="section-title services-title">
              {t.services.title}
            </h2>
          </div>
        </div>
        <div className="service-grid">
          {t.services.items.map((item, index) => (
            <div className="service-card" key={item.title}>
              <span className="service-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <ul>
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  const { t } = useLanguage();
  return (
    <section className="process-section" data-testid="section-process">
      <div className="page-width">
        <div className="section-heading">
          <div>
            <Eyebrow>{t.process.eyebrow}</Eyebrow>
            <h2 className="section-title services-title">{t.process.title}</h2>
          </div>
        </div>
        <div className="process-steps">
          {t.process.steps.map((step, index) => (
            <div className="process-step" key={step.title}>
              <span className="process-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
              <span className="process-when">{step.when}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Home() {
  const { t, language } = useLanguage();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const lead = featuredProjects.slice(0, 2);
  const rest = featuredProjects.slice(2);
  const featuredSeries = series.filter((item) => item.slug === "angolano");

  return (
    <Dialog
      open={dialogOpen}
      onOpenChange={(open) => {
        setDialogOpen(open);
        if (!open) setSelectedProject(null);
      }}
    >
      <section className="hero-section" data-testid="section-home-hero">
        <div className="page-width hero-layout">
          <div className="hero-main">
            <Reveal>
              <Eyebrow>{t.hero.eyebrow}</Eyebrow>
            </Reveal>
            <div className="hero-copy">
              <div className="clip-reveal">
                <h1 className="hero-title">
                  {t.hero.headlineFirst}
                  <br />
                  <i>{t.hero.headlineSecond}</i>
                </h1>
              </div>
            </div>
            <Reveal delay={2} className="hero-intro">
              <p className="hero-lede">{t.hero.description}</p>
              <div className="hero-actions">
                <MagneticLink
                  href="/contact"
                  className="text-link light is-solid"
                  testId="hero-cta-primary"
                >
                  {t.hero.ctaPrimary} <ArrowUpRight size={14} strokeWidth={1.3} />
                </MagneticLink>
                <Link
                  href="/work"
                  className="text-link"
                  data-testid="hero-cta-work"
                >
                  {t.hero.ctaSecondary}
                </Link>
              </div>
            </Reveal>
          </div>
          <Reveal delay={1} className="hero-aside">
            <div className="hero-reel">
              <video
                src={`${import.meta.env.BASE_URL}media/hero-reel.mp4`}
                poster={`${import.meta.env.BASE_URL}media/hero-reel.jpg`}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-hidden="true"
                tabIndex={-1}
              />
              <span className="hero-reel-label">{t.hero.reelLabel}</span>
            </div>
            <div className="hero-meta">
              {t.hero.meta.map((item) => (
                <div className="hero-meta-item" key={item.label}>
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="clients-section" data-testid="section-clients">
        <div className="page-width clients-strip">
          <p className="eyebrow">{t.clients.label}</p>
          <ul className="client-list">
            {t.clients.names.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="selected-work-section"
        data-testid="section-selected-work"
      >
        <div className="page-width">
          <div className="section-heading">
            <div>
              <Eyebrow>{t.home.selectedWork}</Eyebrow>
              <h2 className="section-title">
                {t.home.sectionFirst}
                {t.home.sectionSecond && (
                  <>
                    {" "}
                    <i>{t.home.sectionSecond}</i>
                  </>
                )}
              </h2>
            </div>
            <Link href="/work" className="text-link" data-testid="link-archive">
              {t.home.archiveLink} <ArrowUpRight size={13} strokeWidth={1.3} />
            </Link>
          </div>
          <div className="featured-grid">
            {lead.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={index}
                size="lead"
                isPaused={dialogOpen}
                onOpen={() => setSelectedProject(project)}
              />
            ))}
          </div>
          {rest.length > 0 && (
            <div className="featured-row">
              {rest.map((project, index) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  index={index + 2}
                  isPaused={dialogOpen}
                  onOpen={() => setSelectedProject(project)}
                />
              ))}
            </div>
          )}
          {featuredSeries.map((item) => (
            <SeriesBand key={item.slug} item={item} />
          ))}
        </div>
      </section>

      <Services />
      <Process />
      <ContactBand />
      {selectedProject && <ProjectDetailDialog project={selectedProject} />}
    </Dialog>
  );
}

function Work() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<Filter>("ALL");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const items =
    filter === "ALL"
      ? archiveProjects
      : archiveProjects.filter((project) => project.category === filter);

  return (
    <Dialog
      open={dialogOpen}
      onOpenChange={(open) => {
        setDialogOpen(open);
        if (!open) setSelectedProject(null);
      }}
    >
      <section className="page-section archive-page" data-testid="page-work">
        <div className="page-width">
          <Reveal>
            <Eyebrow>{t.archive.eyebrow}</Eyebrow>
            <h1 className="page-title archive-title">{t.archive.title}</h1>
            <p className="archive-intro">{t.archive.intro}</p>
          </Reveal>
          <div className="archive-bar">
            <FilterBar filter={filter} setFilter={setFilter} />
            <span className="archive-count">
              {items.length}{" "}
              {items.length === 1 ? t.archive.countOne : t.archive.countMany}
            </span>
          </div>
          {items.length > 0 ? (
            <ArchiveGrid
              items={items}
              isPaused={dialogOpen}
              onOpen={(project) => setSelectedProject(project)}
            />
          ) : (
            <p className="archive-empty">{t.archive.empty}</p>
          )}
          <Link href="/" className="text-link archive-back">
            {t.archive.back}
          </Link>
        </div>
      </section>
      {selectedProject && <ProjectDetailDialog project={selectedProject} />}
    </Dialog>
  );
}

function About() {
  const { t } = useLanguage();
  return (
    <section className="page-section" data-testid="page-about">
      <div className="page-width">
        <Reveal>
          <Eyebrow>{t.about.eyebrow}</Eyebrow>
          <h1 className="page-title about-title">
            {t.about.titleFirst}
            <br />
            <i>{t.about.titleSecond}</i>
          </h1>
        </Reveal>
        <div className="about-grid">
          <div className="about-index">
            <img
              className="about-photo"
              src={`${import.meta.env.BASE_URL}media/gio-home.webp`}
              alt={t.about.photoAlt}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div>
            <p className="about-lead">
              <strong>{t.about.lead}</strong>
            </p>
            <p className="about-copy">{t.about.copy}</p>
            <div className="skills-block">
              <Eyebrow>{t.about.focus}</Eyebrow>
              <div className="skill-list">
                <span>{t.about.videoEditing}</span>
                <span>{t.about.motionDesign}</span>
                <span>After Effects</span>
                <span>Premiere Pro</span>
                <span>Photoshop</span>
                <span>Figma</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactBand() {
  const { t } = useLanguage();
  return (
    <section className="contact-band" data-testid="section-contact-band">
      <div className="page-width">
        <Eyebrow>{t.contact.bandEyebrow}</Eyebrow>
        <div className="contact-band-row">
          <h2>
            {t.contact.bandTitleFirst}
            <br />
            <i>{t.contact.bandTitleSecond}</i>
          </h2>
          <MagneticLink
            href="/contact"
            className="text-link light"
            testId="link-start-conversation"
          >
            {t.contact.startConversation}{" "}
            <ArrowUpRight size={14} strokeWidth={1.3} />
          </MagneticLink>
        </div>
      </div>
    </section>
  );
}

function ContactFieldError({
  field,
  message,
}: {
  field: ContactField;
  message?: string;
}) {
  if (!message) return null;
  return (
    <span
      id={`contact-error-${field}`}
      className="contact-field-error"
      data-contact-error={field}
      role="alert"
    >
      {message}
    </span>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});
  const { t } = useLanguage();

  const clearFieldError = (field: ContactField) => {
    setFieldErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
    setError(false);
  };

  return (
    <section className="page-section contact-page" data-testid="page-contact">
      <div className="page-width">
        <Reveal>
          <Eyebrow>{t.contact.eyebrow}</Eyebrow>
          <h1 className="page-title">{t.contact.title}</h1>
        </Reveal>
        <div className="contact-grid">
          <div className="contact-details">
            <p className="contact-lead">{t.contact.lead}</p>
            <p className="contact-intro">{t.contact.intro}</p>
            <a
              href="mailto:gio@lusonihongo.com"
              className="text-link"
              data-testid="link-contact-email"
            >
              <Mail size={15} strokeWidth={1.3} /> gio@lusonihongo.com
            </a>
            <div className="social-links">
              <a
                href="https://www.instagram.com/it0na/"
                target="_blank"
                rel="noreferrer"
                data-testid="link-contact-instagram"
              >
                Instagram
              </a>
              <a
                href="https://www.youtube.com/@abikyoukan2"
                target="_blank"
                rel="noreferrer"
                data-testid="link-contact-youtube"
              >
                YouTube
              </a>
            </div>
          </div>
          <div>
            {sent ? (
              <div
                className="sent-message"
                role="status"
                aria-live="polite"
                data-testid="status-contact-sent"
              >
                <p>{t.contact.messageNoted}</p>
                <span>{t.contact.thanks}</span>
                <span>{t.contact.confirmationDetails}</span>
                <a className="text-link" href="mailto:gio@lusonihongo.com">
                  {t.contact.emailDirect}
                </a>
                <button
                  type="button"
                  className="text-link"
                  onClick={() => setSent(false)}
                  data-testid="button-send-another"
                >
                  {t.contact.sendAnother}
                </button>
              </div>
            ) : (
              <form
                className="contact-form"
                noValidate
                onSubmit={async (event) => {
                  event.preventDefault();
                  setError(false);
                  const form = event.currentTarget;
                  const formData = new FormData(form);
                  const readValue = (field: ContactField) => {
                    const value = formData.get(field);
                    return typeof value === "string" ? value.trim() : "";
                  };
                  const nextErrors: ContactFieldErrors = {};

                  for (const field of ["name", "email", "message"] as const) {
                    if (!readValue(field)) {
                      nextErrors[field] = t.contact.validation.required;
                    }
                  }

                  const email = readValue("email");
                  if (email && !/^\S+@\S+\.\S+$/.test(email)) {
                    nextErrors.email = t.contact.validation.invalidEmail;
                  }

                  const name = readValue("name");
                  if (name && !/\p{L}/u.test(name)) {
                    nextErrors.name = t.contact.validation.invalidName;
                  }

                  setFieldErrors(nextErrors);
                  const firstError = Object.keys(nextErrors)[0] as
                    | ContactField
                    | undefined;
                  if (firstError) {
                    const fieldLabel = form.querySelector<HTMLElement>(
                      `[data-contact-field="${firstError}"]`,
                    );
                    const focusTarget = fieldLabel?.querySelector<HTMLElement>(
                      "input, textarea",
                    );
                    focusTarget?.focus({ preventScroll: true });
                    fieldLabel?.scrollIntoView({
                      behavior: "smooth",
                      block: "center",
                    });
                    return;
                  }

                  setSubmitting(true);
                  const apiBaseUrl = import.meta.env.VITE_API_URL || "/api";
                  try {
                    const response = await fetch(`${apiBaseUrl}/contact`, {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify(Object.fromEntries(formData)),
                    });
                    if (response.ok) {
                      setSent(true);
                    } else {
                      setError(true);
                    }
                  } catch {
                    setError(true);
                  } finally {
                    setSubmitting(false);
                  }
                }}
                data-testid="form-contact"
              >
                <input
                  className="contact-trap"
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />
                <div className="contact-form-grid">
                  <label data-contact-field="name">
                    <span>{t.contact.name}</span>
                    <input
                      required
                      name="name"
                      maxLength={120}
                      placeholder={t.contact.namePlaceholder}
                      aria-invalid={Boolean(fieldErrors.name)}
                      aria-describedby={
                        fieldErrors.name ? "contact-error-name" : undefined
                      }
                      onChange={() => clearFieldError("name")}
                    />
                    <ContactFieldError
                      field="name"
                      message={fieldErrors.name}
                    />
                  </label>
                  <label data-contact-field="email">
                    <span>{t.contact.email}</span>
                    <input
                      required
                      type="email"
                      name="email"
                      maxLength={160}
                      placeholder={t.contact.emailPlaceholder}
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={
                        fieldErrors.email ? "contact-error-email" : undefined
                      }
                      onChange={() => clearFieldError("email")}
                    />
                    <ContactFieldError
                      field="email"
                      message={fieldErrors.email}
                    />
                  </label>
                </div>
                <label data-contact-field="project">
                  <span>{t.contact.project}</span>
                  <input
                    name="project"
                    maxLength={160}
                    placeholder={t.contact.projectPlaceholder}
                    onChange={() => clearFieldError("project")}
                  />
                  <ContactFieldError
                    field="project"
                    message={fieldErrors.project}
                  />
                </label>
                <label data-contact-field="message">
                  <span>{t.contact.message}</span>
                  <textarea
                    required
                    name="message"
                    rows={5}
                    maxLength={2000}
                    placeholder={t.contact.messagePlaceholder}
                    aria-invalid={Boolean(fieldErrors.message)}
                    aria-describedby={
                      fieldErrors.message ? "contact-error-message" : undefined
                    }
                    onChange={() => clearFieldError("message")}
                  />
                  <ContactFieldError
                    field="message"
                    message={fieldErrors.message}
                  />
                </label>
                {error && (
                  <p className="contact-error" role="alert">
                    {t.contact.error}
                  </p>
                )}
                <button
                  type="submit"
                  className="text-link light is-solid contact-submit"
                  disabled={submitting}
                  data-testid="button-contact-submit"
                >
                  {submitting ? t.contact.sending : t.contact.sendMessage}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}


function Router() {
  return (
    <Layout>
      <ErrorBoundary>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/work" component={Work} />
          <Route path="/model" component={ModelPage} />
          <Route path="/analytics">
            <Suspense fallback={null}>
              <AnalyticsPage />
            </Suspense>
          </Route>
          <Route path="/descomplicado">
            <Suspense fallback={null}>
              <DescomplicadoPage />
            </Suspense>
          </Route>
          <Route path="/about" component={About} />
          <Route path="/contact" component={Contact} />
          <Route component={NotFound} />
        </Switch>
      </ErrorBoundary>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <CustomCursor />
      <TooltipProvider>
        <ThemeProvider>
          <LanguageProvider>
            <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
              <Router />
            </WouterRouter>
          </LanguageProvider>
        </ThemeProvider>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
