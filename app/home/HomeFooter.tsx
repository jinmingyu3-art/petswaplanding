"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import PrivacyChoices from "@/components/PrivacyChoices";

/** One column of links. On a phone the heading opens and closes it. */
function Column({ title, open, onToggle, children }: { title: string; open: boolean; onToggle: () => void; children: ReactNode }) {
  return (
    <div className={open ? "footer-col is-open" : "footer-col"}>
      <h3>
        <button className="footer-heading" type="button" aria-expanded={open} onClick={onToggle}>
          {title}
          <span className="chev" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></span>
        </button>
      </h3>
      <div className="footer-panel"><ul>{children}</ul></div>
    </div>
  );
}

export default function HomeFooter() {
  const [openColumn, setOpenColumn] = useState<string | null>(null);
  const column = (title: string) => ({
    title,
    open: openColumn === title,
    onToggle: () => setOpenColumn((now) => (now === title ? null : title)),
  });

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-main">
          <div className="footer-brand">
              <a className="logo" href="#top" aria-label="ThePetSwap home">
                <span>ThePetSwap</span>
              </a>
              <p className="footer-tagline">
                <span>Free pet care between neighbors.</span>
                <span>Earn points. Swap care. Save money.</span>
              </p>
              <div className="footer-social">
                <a href="https://www.instagram.com/thepetswap/" target="_blank" rel="noopener" aria-label="ThePetSwap on Instagram">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6" fill="currentColor" stroke="none"/></svg>
                </a>
                <a href="https://www.facebook.com/profile.php?id=926006523923816" target="_blank" rel="noopener" aria-label="ThePetSwap on Facebook">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.4 21v-7.2h2.42l.36-2.8H13.4V9.2c0-.81.23-1.36 1.4-1.36h1.5V5.35c-.26-.03-1.15-.11-2.19-.11-2.17 0-3.65 1.32-3.65 3.75v2H8.04v2.8h2.42V21h2.94Z"/></svg>
                </a>
                <a href="https://www.tiktok.com/@thepetswap" target="_blank" rel="noopener" aria-label="ThePetSwap on TikTok">
                  <svg width="19" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.6 3c.4 2.1 1.75 3.45 3.9 3.65v2.95c-1.5 0-2.85-.46-3.9-1.25v6.1c0 3.55-2.55 5.85-5.85 5.85A5.68 5.68 0 0 1 5 14.6c0-3.25 2.6-5.7 5.95-5.55v3.05c-1.6-.3-3 .85-3 2.45 0 1.45 1.15 2.6 2.65 2.6 1.7 0 2.95-1.25 2.95-3.05V3h3.05Z"/></svg>
                </a>
              </div>
            </div>

          <Column {...column("Explore")}>
            <li><a href="#how">How It Works</a></li>
            <li><a href="#safety">Trust &amp; Safety</a></li>
            <li><a href="#faq">FAQs</a></li>
          </Column>

          <Column {...column("Support")}>
            <li><Link href="/support">Help Center</Link></li>
            <li><a href="mailto:support@thepetswap.com">Contact Us</a></li>
            <li><Link href="/delete-account">Delete Account</Link></li>
          </Column>

          <Column {...column("Legal & Privacy")}>
            <li><Link href="/privacy">Privacy Policy</Link></li>
            <li><Link href="/terms">Terms of Service</Link></li>
            <li><PrivacyChoices /></li>
          </Column>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} ThePetSwap. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
