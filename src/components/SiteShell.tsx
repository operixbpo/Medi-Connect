"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  ChatCircleText,
  Info,
  List,
  X,
} from "@phosphor-icons/react";

const NAV_ITEMS = [
  { href: "/why-malaysia", label: "Why Malaysia" },
  { href: "/hospitals", label: "Hospitals" },
  { href: "/services", label: "Our Services" },
  { href: "/journey", label: "Your Journey" },
  { href: "/about", label: "About" },
] as const;

type PreviewControlsContextValue = {
  openChat: () => void;
  openContactDialog: (channel: "Call us" | "WhatsApp") => void;
};

const PreviewControlsContext = createContext<PreviewControlsContextValue>({
  openChat: () => undefined,
  openContactDialog: () => undefined,
});

export function usePreviewControls() {
  return useContext(PreviewControlsContext);
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();

  const [menuOpenPath, setMenuOpenPath] = useState<string | null>(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [dialogChannel, setDialogChannel] = useState<
    "Call us" | "WhatsApp" | null
  >(null);

  const menuOpen = menuOpenPath === pathname;

  const dialogRef = useRef<HTMLDialogElement>(null);
  const chatButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpenPath(null);
        setChatOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (dialogChannel && !dialog.open) {
      dialog.showModal();
    } else if (!dialogChannel && dialog.open) {
      dialog.close();
    }
  }, [dialogChannel]);

  const openChat = useCallback(() => setChatOpen(true), []);
  const openContactDialog = useCallback(
    (channel: "Call us" | "WhatsApp") => setDialogChannel(channel),
    [],
  );

  return (
    <PreviewControlsContext.Provider value={{ openChat, openContactDialog }}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <div className="preview-bar" role="status">
        <div className="preview-bar-inner">
          <Info size={15} weight="regular" aria-hidden="true" />
          <span>
            Design preview: explore the experience. Enquiries are not sent.{" "}
            <Link href="/preview-notes">Preview notes</Link>
          </span>
        </div>
      </div>

      <header className="site-header">
        <div className="container header-inner">
          <Link
            aria-label="MediConnect Malaysia home"
            className="brand-link"
            href="/"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/logo.webp"
              alt="MediConnect Malaysia"
              loading="eager"
            />
          </Link>

          <nav className="main-nav" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="nav-link"
                aria-current={pathname === item.href ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="header-controls">
            <Link className="btn btn-primary header-cta" href="/plan">
              <span>Plan My Visit</span>
              <span className="btn-badge" aria-hidden="true">
                <ArrowUpRight size={15} weight="bold" />
              </span>
            </Link>

            <button
              type="button"
              className="menu-btn"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              onClick={() =>
                setMenuOpenPath((prev) => (prev === pathname ? null : pathname))
              }
            >
              {menuOpen ? (
                <X size={18} weight="regular" aria-hidden="true" />
              ) : (
                <List size={18} weight="regular" aria-hidden="true" />
              )}
              <span>{menuOpen ? "Close" : "Menu"}</span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence initial={false}>
        {menuOpen ? (
          <motion.nav
            id="mobile-nav"
            className="mobile-drawer"
            aria-label="Mobile navigation"
            initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={
              prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }
            }
            transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/costs">Costs and Planning</Link>
            <Link href="/contact">Contact and Offices</Link>
            <div style={{ marginTop: 18 }}>
              <Link
                className="btn btn-primary"
                style={{ width: "100%", justifyContent: "space-between" }}
                href="/plan"
              >
                <span>Plan My Visit</span>
                <span className="btn-badge" aria-hidden="true">
                  <ArrowUpRight size={15} weight="bold" />
                </span>
              </Link>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>

      <div key={pathname}>{children}</div>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-col">
            <Link className="footer-logo-badge" href="/">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/logo.webp"
                alt="MediConnect Malaysia"
                className="footer-logo-img"
                loading="lazy"
              />
            </Link>
            <p style={{ marginTop: 14, maxWidth: "30ch", fontSize: "0.92rem" }}>
              Medical care in Malaysia, with practical coordination from
              Bangladesh.
            </p>
          </div>

          <div className="footer-col">
            <h3>Explore</h3>
            <Link href="/hospitals">Hospitals</Link>
            <Link href="/why-malaysia">Why Malaysia</Link>
            <Link href="/services">Our Services</Link>
          </div>

          <div className="footer-col">
            <h3>Plan your visit</h3>
            <Link href="/plan">Plan My Visit</Link>
            <Link href="/journey">Your Journey</Link>
            <Link href="/costs">Costs and Planning</Link>
            <Link href="/contact">Contact and Offices</Link>
          </div>

          <div className="footer-col">
            <h3>Offices in Bangladesh</h3>
            <p style={{ fontSize: "0.9rem" }}>
              Banani, Dhaka
              <br />
              Kalabagan, Dhaka
              <br />
              Chattogram
            </p>
            <Link
              href="/about"
              className="inline-link"
              style={{
                marginTop: 10,
                display: "inline-flex",
                color: "#8ee0f2",
              }}
            >
              Meet MediConnect
              <ArrowRight size={15} weight="regular" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="container">
          <div className="footer-watermark" aria-hidden="true">
            MediConnect
          </div>
          <div className="footer-bottom">
            <span>2026 MediConnect Malaysia</span>
            <Link href="/preview-notes">
              About this preview and image credits
            </Link>
            <span>English (Bengali planned later)</span>
          </div>
        </div>
      </footer>

      <button
        ref={chatButtonRef}
        type="button"
        className="chat-fab"
        aria-controls="chat-drawer"
        aria-expanded={chatOpen}
        onClick={() => setChatOpen((prev) => !prev)}
      >
        <ChatCircleText size={18} weight="regular" aria-hidden="true" />
        <span>Preview chat</span>
      </button>

      <AnimatePresence initial={false}>
        {chatOpen ? (
          <motion.section
            id="chat-drawer"
            className="chat-drawer"
            aria-label="Chat preview"
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 12, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 8, scale: 0.98 }
            }
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="chat-drawer-head">
              <strong>MediConnect Preview</strong>
              <button
                type="button"
                className="icon-btn"
                style={{ width: 32, height: 32 }}
                aria-label="Close chat preview"
                onClick={() => {
                  setChatOpen(false);
                  chatButtonRef.current?.focus();
                }}
              >
                <X size={16} weight="regular" aria-hidden="true" />
              </button>
            </div>
            <h3>Live chat is offline in preview</h3>
            <p>
              This preview is not connected to a live coordinator yet. You can
              try the callback request form instead.
            </p>
            <Link
              className="btn btn-primary"
              style={{ width: "100%", justifyContent: "space-between" }}
              href="/contact"
              onClick={() => setChatOpen(false)}
            >
              <span>Request a Callback</span>
              <span className="btn-badge" aria-hidden="true">
                <ArrowUpRight size={15} weight="bold" />
              </span>
            </Link>
          </motion.section>
        ) : null}
      </AnimatePresence>

      <dialog
        ref={dialogRef}
        className="preview-dialog"
        onClose={() => setDialogChannel(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            setDialogChannel(null);
          }
        }}
      >
        <div className="dialog-head">
          <h2>
            {dialogChannel === "WhatsApp"
              ? "WhatsApp preview"
              : "Phone call preview"}
          </h2>
          <button
            type="button"
            className="icon-btn"
            style={{ width: 34, height: 34 }}
            aria-label="Close dialog"
            onClick={() => setDialogChannel(null)}
          >
            <X size={16} weight="regular" aria-hidden="true" />
          </button>
        </div>
        <p>
          Official phone and WhatsApp numbers will be connected before public
          launch. No enquiry is transmitted from this design preview.
        </p>
        <div className="actions-row" style={{ marginTop: 22 }}>
          <Link
            className="btn btn-primary"
            href="/contact"
            onClick={() => setDialogChannel(null)}
          >
            <span>Request a Callback</span>
            <span className="btn-badge" aria-hidden="true">
              <ArrowUpRight size={15} weight="bold" />
            </span>
          </Link>
          <button
            type="button"
            className="btn btn-secondary btn-plain"
            onClick={() => setDialogChannel(null)}
          >
            Close
          </button>
        </div>
      </dialog>
    </PreviewControlsContext.Provider>
  );
}
