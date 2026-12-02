"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { SITE_CONFIG } from "@/lib/site-config";

const DISMISSED_STORAGE_KEY = "macpl_wa_widget_dismissed";

const WHATSAPP_BG_PATTERN =
  "url(\"data:image/svg+xml,%3Csvg width='120' height='120' viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23000000' stroke-opacity='0.045' stroke-width='1.2'%3E%3Cpath d='M20 24c4-4 10-4 14 0s4 10 0 14l-7 7-7-7c-4-4-4-10 0-14z'/%3E%3Ccircle cx='85' cy='28' r='8'/%3E%3Crect x='22' y='78' width='18' height='12' rx='4'/%3E%3Cpath d='M78 86l14-6-6 14-2-6z'/%3E%3Ccircle cx='56' cy='58' r='5'/%3E%3C/g%3E%3C/svg%3E\")";

export default function FloatingWhatsAppButton() {
  const pathname = usePathname() || "/";
  const [isOpen, setIsOpen] = useState(false);
  const [isButtonHovered, setIsButtonHovered] = useState(false);
  const [isCloseHovered, setIsCloseHovered] = useState(false);

  useEffect(() => {
    try {
      const dismissed = sessionStorage.getItem(DISMISSED_STORAGE_KEY) === "1";
      if (!dismissed) {
        setIsOpen(true);
      }
    } catch {
      setIsOpen(true);
    }
  }, []);

  // Build grounded context-aware message from current pathname & venue title
  const getPrefilledMessage = (): string => {
    if (pathname === "/" || pathname === "") {
      return "Hi Modern Audio Co., I'd like to discuss an audio requirement.";
    }

    if (pathname === "/solutions") {
      return "Hi Modern Audio Co., I'm interested in exploring your commercial audio solutions.";
    }

    if (pathname.startsWith("/solutions/")) {
      const slug = pathname.replace("/solutions/", "").split("/")[0].split("?")[0];
      const matchedSpace = SITE_CONFIG.spaces.find((s) => s.slug === slug);
      if (matchedSpace) {
        return `Hi Modern Audio Co., I'm interested in sound systems for ${matchedSpace.label}.`;
      }
      return "Hi Modern Audio Co., I'm interested in commercial sound systems for my venue.";
    }

    if (pathname === "/contact") {
      return "Hi Modern Audio Co., I'd like to connect regarding an audio requirement.";
    }

    if (pathname === "/thank-you") {
      return "Hi Modern Audio Co., I just submitted an enquiry and would like to connect.";
    }

    return "Hi Modern Audio Co., I'd like to discuss an audio requirement.";
  };

  const message = getPrefilledMessage();
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;

  const handleOpenChatClick = () => {
    if (typeof window !== "undefined") {
      try {
        if (typeof (window as unknown as { fbq?: (action: string, event: string) => void }).fbq === "function") {
          (window as unknown as { fbq: (action: string, event: string) => void }).fbq("track", "Contact");
        }
        if (
          typeof (
            window as unknown as {
              gtag?: (command: string, action: string, params: Record<string, string>) => void;
            }
          ).gtag === "function"
        ) {
          (
            window as unknown as {
              gtag: (command: string, action: string, params: Record<string, string>) => void;
            }
          ).gtag("event", "contact", { method: "whatsapp" });
        }
      } catch {
        // Silent catch for ad-blockers / tracking disabled environments
      }
    }
  };

  const handleDismiss = () => {
    setIsOpen(false);
    try {
      sessionStorage.setItem(DISMISSED_STORAGE_KEY, "1");
    } catch {
      // Ignore storage access errors
    }
  };

  const handleExpand = () => {
    setIsOpen(true);
    try {
      sessionStorage.removeItem(DISMISSED_STORAGE_KEY);
    } catch {
      // Ignore storage access errors
    }
  };

  if (!isOpen) {
    return (
      <button
        type="button"
        onClick={handleExpand}
        aria-label="Open WhatsApp chat"
        className="floating-wa-btn"
        style={{
          position: "fixed",
          left: "20px",
          bottom: "calc(20px + env(safe-area-inset-bottom, 0px))",
          width: "44px",
          height: "44px",
          borderRadius: "50%",
          backgroundColor: "#25D366",
          color: "#FFFFFF",
          border: "none",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 55,
          boxShadow: "0 5px 14px rgba(0, 0, 0, 0.4), 0 2px 6px rgba(37, 211, 102, 0.32)",
          transition: "transform 0.2s ease, box-shadow 0.2s ease",
          outlineOffset: "3px",
          padding: 0,
        }}
      >
        <svg
          viewBox="0 0 24 24"
          width="23"
          height="23"
          fill="currentColor"
          aria-hidden="true"
          style={{ display: "block" }}
        >
          <path d="M17.472 14.382c-.301-.15-1.78-.878-2.056-.979-.276-.1-.476-.15-.676.15-.2.3-.776.979-.951 1.18-.175.2-.351.226-.652.076-.3-.15-1.268-.468-2.416-1.492-.893-.797-1.496-1.781-1.671-2.082-.176-.3-.019-.462.132-.612.136-.135.301-.35.451-.525.15-.175.2-.3.301-.5.1-.2.05-.375-.025-.525-.075-.15-.676-1.631-.926-2.234-.244-.588-.492-.508-.676-.517-.175-.009-.376-.01-.576-.01-.2 0-.526.075-.802.375-.276.3-1.052 1.028-1.052 2.508 0 1.48 1.077 2.908 1.228 3.109.15.2 2.12 3.236 5.135 4.54.717.31 1.277.496 1.713.634.72.229 1.375.196 1.893.12.577-.085 1.78-.727 2.03-1.43.251-.702.251-1.303.176-1.43-.075-.127-.276-.202-.576-.352zM12.04 2C6.545 2 2.08 6.465 2.08 11.96c0 1.944.56 3.76 1.532 5.297L2 22l4.887-1.579a9.92 9.92 0 005.153 1.439h.004c5.494 0 9.96-4.465 9.96-9.96 0-2.66-1.036-5.16-2.918-7.042A9.897 9.897 0 0012.04 2zm0 18.25h-.003a8.27 8.27 0 01-4.223-1.157l-.303-.18-3.138 1.013 1.036-3.058-.198-.315a8.25 8.25 0 01-1.267-4.588c0-4.567 3.716-8.283 8.288-8.283 2.213 0 4.293.863 5.858 2.428a8.232 8.232 0 012.424 5.858c0 4.568-3.716 8.284-8.288 8.284z" />
        </svg>
      </button>
    );
  }

  return (
    <div
      role="dialog"
      aria-label="WhatsApp Chat Widget"
      style={{
        position: "fixed",
        left: "20px",
        bottom: "calc(20px + env(safe-area-inset-bottom, 0px))",
        width: "min(290px, calc(100vw - 32px))",
        borderRadius: "16px",
        overflow: "hidden",
        backgroundColor: "#EFECE6",
        backgroundImage: WHATSAPP_BG_PATTERN,
        boxShadow: "0 12px 30px rgba(0, 0, 0, 0.32), 0 4px 10px rgba(0, 0, 0, 0.14)",
        border: "1px solid rgba(0, 0, 0, 0.08)",
        zIndex: 55,
        fontFamily: "var(--font-family-sans), system-ui, -apple-system, sans-serif",
      }}
    >
      {/* Top Green Header Bar */}
      <div
        style={{
          backgroundColor: "#25D366",
          padding: "10px 14px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          color: "#FFFFFF",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="currentColor"
            aria-hidden="true"
            style={{ display: "block", flexShrink: 0 }}
          >
            <path d="M17.472 14.382c-.301-.15-1.78-.878-2.056-.979-.276-.1-.476-.15-.676.15-.2.3-.776.979-.951 1.18-.175.2-.351.226-.652.076-.3-.15-1.268-.468-2.416-1.492-.893-.797-1.496-1.781-1.671-2.082-.176-.3-.019-.462.132-.612.136-.135.301-.35.451-.525.15-.175.2-.3.301-.5.1-.2.05-.375-.025-.525-.075-.15-.676-1.631-.926-2.234-.244-.588-.492-.508-.676-.517-.175-.009-.376-.01-.576-.01-.2 0-.526.075-.802.375-.276.3-1.052 1.028-1.052 2.508 0 1.48 1.077 2.908 1.228 3.109.15.2 2.12 3.236 5.135 4.54.717.31 1.277.496 1.713.634.72.229 1.375.196 1.893.12.577-.085 1.78-.727 2.03-1.43.251-.702.251-1.303.176-1.43-.075-.127-.276-.202-.576-.352zM12.04 2C6.545 2 2.08 6.465 2.08 11.96c0 1.944.56 3.76 1.532 5.297L2 22l4.887-1.579a9.92 9.92 0 005.153 1.439h.004c5.494 0 9.96-4.465 9.96-9.96 0-2.66-1.036-5.16-2.918-7.042A9.897 9.897 0 0012.04 2zm0 18.25h-.003a8.27 8.27 0 01-4.223-1.157l-.303-.18-3.138 1.013 1.036-3.058-.198-.315a8.25 8.25 0 01-1.267-4.588c0-4.567 3.716-8.283 8.288-8.283 2.213 0 4.293.863 5.858 2.428a8.232 8.232 0 012.424 5.858c0 4.568-3.716 8.284-8.288 8.284z" />
          </svg>
          <span style={{ fontSize: "14px", fontWeight: 500, letterSpacing: "0.01em" }}>
            WhatsApp
          </span>
        </div>

        <button
          type="button"
          onClick={handleDismiss}
          onMouseEnter={() => setIsCloseHovered(true)}
          onMouseLeave={() => setIsCloseHovered(false)}
          aria-label="Close WhatsApp chat widget"
          style={{
            width: "24px",
            height: "24px",
            borderRadius: "50%",
            border: "none",
            backgroundColor: isCloseHovered ? "rgba(0, 0, 0, 0.34)" : "rgba(0, 0, 0, 0.2)",
            color: "#FFFFFF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            padding: 0,
            transition: "background-color 0.2s ease",
          }}
        >
          <svg viewBox="0 0 24 24" width="13" height="13" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      {/* Chat Message Bubble Area */}
      <div style={{ padding: "14px 14px 10px" }}>
        <div
          style={{
            position: "relative",
            backgroundColor: "#FFFFFF",
            color: "#3B4A54",
            fontSize: "12.5px",
            lineHeight: 1.45,
            padding: "10px 13px",
            borderRadius: "4px 12px 12px 12px",
            border: "1px solid rgba(0, 0, 0, 0.06)",
            boxShadow: "0 1px 2px rgba(0, 0, 0, 0.06)",
          }}
        >
          {/* Speech bubble tail */}
          <span
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "-6px",
              top: "7px",
              width: 0,
              height: 0,
              borderTop: "5px solid transparent",
              borderBottom: "5px solid transparent",
              borderRight: "7px solid #FFFFFF",
              filter: "drop-shadow(-1px 0 0 rgba(0, 0, 0, 0.05))",
            }}
          />
          Welcome to {SITE_CONFIG.shortName}, How can I help you?
        </div>
      </div>

      {/* Open Chat Action Pill Button */}
      <div style={{ padding: "2px 14px 14px" }}>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open WhatsApp chat"
          onClick={handleOpenChatClick}
          onMouseEnter={() => setIsButtonHovered(true)}
          onMouseLeave={() => setIsButtonHovered(false)}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            backgroundColor: isButtonHovered ? "#20BD5A" : "#25D366",
            color: "#FFFFFF",
            borderRadius: "9999px",
            padding: "8px 18px",
            fontSize: "13px",
            fontWeight: 600,
            textDecoration: "none",
            boxShadow: isButtonHovered
              ? "0 6px 14px rgba(37, 211, 102, 0.45)"
              : "0 3px 9px rgba(37, 211, 102, 0.28)",
            transition: "background-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease",
            transform: isButtonHovered ? "translateY(-1px)" : "translateY(0)",
          }}
        >
          {/* Crisp outline send / paper-plane icon matching reference */}
          <svg
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 11.5L21 4L14.5 21L11.5 13.5L3 11.5Z" />
            <path d="M21 4L11.5 13.5" />
          </svg>
          <span>Open chat</span>
        </a>
      </div>
    </div>
  );
}
