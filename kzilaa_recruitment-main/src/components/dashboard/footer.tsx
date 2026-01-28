"use client";

import {
  Mail,
  Phone,
  ExternalLink,
  Twitter,
  Instagram,
  Linkedin,
  Facebook,
} from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full bg-black pt-20 pb-10 mt-20 relative overflow-hidden border-t border-zinc-900/50">
      {/* --------------------------------------------------
          1. THE HERO FOOTER IMAGE (MOBILE: ADJUSTED - SLIGHTLY REDUCED)
      -------------------------------------------------- */}
      {/* Height reduced slightly to 320px on mobile */}
      <div className="absolute bottom-0 left-0 w-full h-[320px] md:h-[400px] z-0 pointer-events-none">
        <img
          src="/herofooter.png"
          alt="Footer Mascot"
          // MOBILE ADJUSTMENTS:
          // 1. object-left-bottom: Keeps Fox (Left) visible, cuts empty Right side.
          // 2. scale-105: Reduced zoom slightly (was 110).
          // Desktop (md:) remains exactly as before.
          className="w-full h-full object-cover object-left-bottom md:object-bottom opacity-60 drop-shadow-[0_-20px_40px_rgba(0,0,0,0.8)] scale-105 md:scale-110 translate-x-0 md:translate-x-16"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-black"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 lg:px-12 max-w-[1400px] relative z-10">
        {/* --------------------------------------------------
            MAIN CONTENT
        -------------------------------------------------- */}
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8 mb-42 pt-8">
          {/* --------------------------------------------------
              LEFT: BRANDING & SOCIALS
          -------------------------------------------------- */}
          <div className="flex flex-col gap-4 max-w-md text-center md:text-left">
            <div>
              <h3 className="text-4xl font-black tracking-tighter text-white uppercase leading-none drop-shadow-lg">
                SRMKZILLA
              </h3>
              <p className="font-mono text-[10px] text-zinc-400 tracking-[0.3em] uppercase mt-1">
                moz<span className="text-[#f0634d] font-bold">://</span>a campus
                club
              </p>
            </div>

            <p className="text-zinc-400 text-xs leading-relaxed font-medium drop-shadow-md">
              Think. Code. Innovate. The official Mozilla campus club of SRMIST.
            </p>

            {/* SOCIAL LINKS */}
            <div className="flex items-center justify-center md:justify-start gap-4 mt-2">
              <a
                href="https://twitter.com/SRMKZILLA_Club"
                target="_blank"
                className="text-zinc-500 hover:text-[#f0634d] transition-colors"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="https://www.instagram.com/srmkzilla/"
                target="_blank"
                className="text-zinc-500 hover:text-[#f0634d] transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://www.linkedin.com/company/srmkzilla/"
                target="_blank"
                className="text-zinc-500 hover:text-[#f0634d] transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="https://m.facebook.com/SRMKZILLA/"
                target="_blank"
                className="text-zinc-500 hover:text-[#f0634d] transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://community.srmkzilla.net"
                target="_blank"
                className="text-zinc-500 hover:text-[#f0634d] transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037 13.56 13.56 0 0 0-.616 1.268 18.28 18.28 0 0 0-5.473 0 13.59 13.59 0 0 0-.618-1.268.077.077 0 0 0-.079-.037 19.736 19.736 0 0 0-4.885 1.515.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-1.28 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006 1.28 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z" />
                </svg>
              </a>
            </div>
          </div>

          {/* --------------------------------------------------
              RIGHT: QUERY BOX (Centered on Mobile)
          -------------------------------------------------- */}
          <div className="flex flex-col gap-4 bg-black/80 p-6 rounded-2xl border border-white/10 backdrop-blur-xl shadow-2xl min-w-[320px] hover:border-[#f0634d]/40 transition-colors mx-auto md:mx-0">
            <h4 className="text-[#f0634d] font-bold text-[10px] uppercase tracking-widest border-b border-white/10 pb-3 mb-1 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#f0634d] animate-pulse"></span>
              Get in Touch
            </h4>

            {/* Saiswarup Nayak */}
            <div className="flex flex-col gap-1.5">
              <span className="text-zinc-200 font-bold text-xs uppercase tracking-wider">
                Saiswarup Nayak
              </span>
              <a
                href="tel:8310371698"
                className="group flex items-center gap-3 text-zinc-400 text-xs hover:text-[#f0634d] transition-colors cursor-pointer"
              >
                <Phone className="h-3.5 w-3.5" /> <span>+91 83103 71698</span>
              </a>
            </div>

            {/* Vijay Bala Mahalingam */}
            <div className="flex flex-col gap-1.5 mt-1">
              <span className="text-zinc-200 font-bold text-xs uppercase tracking-wider">
                Vijay Bala Mahalingam
              </span>
              <a
                href="tel:9677880290"
                className="group flex items-center gap-3 text-zinc-400 text-xs hover:text-[#54a870] transition-colors cursor-pointer"
              >
                <Phone className="h-3.5 w-3.5" /> <span>+91 96778 80290</span>
              </a>
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1.5 mt-1 border-t border-white/5 pt-2">
              <a
                href="mailto:technical@srmkzilla.net"
                className="group flex items-center gap-3 text-zinc-400 text-xs hover:text-white transition-colors cursor-pointer"
              >
                <Mail className="h-3.5 w-3.5" />{" "}
                <span>technical@srmkzilla.net</span>
              </a>
            </div>

            <a
              href="https://github.com/srm-kzilla"
              target="_blank"
              className="text-[10px] text-zinc-500 underline flex items-center gap-1 hover:text-white transition-colors mt-2 ml-1"
            >
              GitHub <ExternalLink className="h-2.5 w-2.5" />
            </a>
          </div>
        </div>

        {/* --------------------------------------------------
            BOTTOM BAR (Copyright)
        -------------------------------------------------- */}
        <div className="border-t border-white/10 pt-4 flex flex-col md:flex-row justify-between items-center gap-2 relative z-20">
          <div className="text-zinc-600 text-[10px] font-mono uppercase tracking-wider">
            © 2026 SRMKZILLA. All Rights Reserved.
          </div>

          <div className="text-zinc-500 text-xs font-medium flex items-center gap-1.5 bg-black/40 px-3 py-1 rounded-full border border-white/5 backdrop-blur-sm">
            Crafted with{" "}
            <span className="text-[#f0634d] animate-pulse text-sm">❤️</span> by
            SRMKZILLA
          </div>
        </div>
      </div>
    </footer>
  );
}