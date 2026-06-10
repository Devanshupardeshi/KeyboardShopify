"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Hero() {
  const heroRef = useRef(null);
  const leftTextRef = useRef(null);
  const rightTextRef = useRef(null);
  const productRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    let ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "+=100%", // Pin for one full screen scroll
          scrub: 1.5,
          pin: true, // LOCK SECTION
          pinSpacing: false, // DON'T PUSH CONTENT BELOW
          anticipatePin: 1,
        }
      });

      // Background Text Divergence
      tl.to(leftTextRef.current, {
        xPercent: -150, // Glide left
        ease: "none"
      }, 0);

      tl.to(rightTextRef.current, {
        xPercent: 150, // Glide right
        ease: "none"
      }, 0);

      // Product Parallax "Pop"
      tl.to(productRef.current, {
        scale: 1.25,
        y: -100, // Move up as it scales
        z: 200, // Z-perspective
        ease: "power2.out"
      }, 0);

    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="hero-section">
      {/* Top Navigation Overlay */}
      <div className="hero-top-bar">
        <div className="bar-left">
          <div className="pill-btn">OXI ONE</div>
          <div className="pill-btn">META-T/V</div>
          <div className="pill-btn">CORAL</div>
        </div>
        
        <div className="bar-center">
          <div className="brand-logo-alt">OXI</div>
        </div>

        <div className="bar-right">
          <Link href="/collections" className="pill-btn">SHOP</Link>
          <div className="pill-btn">SUPPORT</div>
          <div className="pill-btn">FORUM</div>
          <div className="pill-btn">BLOG</div>
        </div>
      </div>

      {/* Main Visual Layer */}
      <div ref={leftTextRef} className="hero-bg-text left">KEY</div>
      <div ref={productRef} className="hero-product-container">
        <Image 
          src="/assets/hero_product.png" 
          alt="KeyFor MKII" 
          width={1600} 
          height={1000} 
          className="hero-product-image"
          priority
        />
      </div>
      <div ref={rightTextRef} className="hero-bg-text right">FOR</div>

      {/* Bottom Information Layers */}
      <div className="hero-bottom-left">
        <p className="technical-desc">
          INTRODUCING ONE MKII: <br />
          THE EVOLVED PORTABLE <br />
          PERFORMANCE SEQUENCER.
        </p>
      </div>

      <div className="hero-bottom-right">
        <div className="preorder-card">
          <div className="card-header">
            <span>Claim your MKII — Limited First Batch</span>
          </div>
          <button className="btn-preorder">PRE-ORDER</button>
        </div>
      </div>
    </section>
  );
}
