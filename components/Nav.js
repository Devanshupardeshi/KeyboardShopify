"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={scrolled ? "scrolled" : ""}>
      <div className="grid-container nav-grid">
        <ul className="nav-pill-links">
          <li><Link href="#">Shop</Link></li>
          <li><Link href="#">About</Link></li>
          <li><Link href="#">Blog</Link></li>
        </ul>
        
        <div className="nav-brand-mark">
          <div className="line"></div>
          <div className="line"></div>
        </div>

        <div className="nav-right">
          <Link href="/" className="nav-logo-text">KEYFOR</Link>
          <Link href="#" className="nav-cart">
            <span className="cart-icon">🛒</span>
            <span className="cart-count">0</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
