"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getCollections } from "@/lib/shopify";

export default function CollectionsIndex() {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);
  const containerRef = useRef(null);
  const itemsRef = useRef([]);

  useEffect(() => {
    const fetchCollections = async () => {
      const data = await getCollections();
      setCollections(data);
      setLoading(false);
    };
    fetchCollections();
  }, []);

  useEffect(() => {
    if (!loading && collections.length > 0) {
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        // Hero Reveal
        gsap.from(".collections-hero-title", {
          y: 80,
          opacity: 0,
          duration: 1.5,
          ease: "power4.out"
        });

        // Staggered grid reveal
        gsap.from(itemsRef.current, {
          y: 40,
          opacity: 0,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".collections-grid",
            start: "top 85%",
          }
        });
      }, containerRef);

      return () => ctx.revert();
    }
  }, [loading, collections]);

  if (loading) {
    return (
      <div className="loading-state">
        <div className="loader-ring"></div>
        <p>Analyzing Archives...</p>
      </div>
    );
  }

  return (
    <main ref={containerRef} className="collections-index-page">
      {/* Editorial Header */}
      <section className="collections-hero">
        <div className="grid-container">
          <div className="col-span-12 hard-left">
            <Link href="/" className="breadcrumb-link">← Return to Gallery</Link>
            <h1 className="collections-hero-title">The Archives</h1>
            <p className="collections-hero-desc">Explore our curated collections of mechanical precision and acoustic mastery. Every series represents a unique milestone in tactile architecture.</p>
          </div>
        </div>
      </section>

      {/* Collections Grid */}
      <section className="collections-grid-section">
        <div className="grid-container collections-grid">
          {collections.map((collection, index) => (
            <Link 
              key={collection.id} 
              href={`/collections/${collection.handle}`} 
              className="collection-card col-span-6"
              ref={el => itemsRef.current[index] = el}
            >
              <div className="collection-card-image-wrap">
                <Image 
                  src={collection.image?.url || "/assets/placeholder_collection.png"} 
                  alt={collection.title}
                  width={800}
                  height={1000}
                  className="collection-card-image"
                />
                <div className="collection-card-overlay">
                  <span className="collection-explore">Explore Archive →</span>
                </div>
              </div>
              <div className="collection-card-info hard-left">
                <h3 className="collection-card-title">{collection.title}</h3>
                <p className="collection-card-desc">{collection.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <style jsx>{`
        .collections-index-page {
          background: #000;
          color: #fff;
          min-height: 100vh;
          padding: 140px 0 100px;
        }

        .breadcrumb-link {
          display: inline-block;
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          color: var(--accent);
          text-decoration: none;
          margin-bottom: 40px;
          font-weight: 700;
        }

        .collections-hero-title {
          font-size: clamp(60px, 12vw, 160px);
          line-height: 0.85;
          margin-bottom: 32px;
          letter-spacing: -0.05em;
        }

        .collections-hero-desc {
          max-width: 500px;
          font-size: 18px;
          color: #888;
          line-height: 1.4;
          margin-bottom: 80px;
        }

        .collections-grid-section {
          padding-bottom: 120px;
        }

        .collection-card {
          text-decoration: none;
          color: inherit;
          display: flex;
          flex-direction: column;
          gap: 24px;
          margin-bottom: 60px;
        }

        .collection-card-image-wrap {
          position: relative;
          aspect-ratio: 4/5;
          overflow: hidden;
          background: #111;
        }

        .collection-card-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 1.2s cubic-bezier(0.19, 1, 0.22, 1);
        }

        .collection-card:hover .collection-card-image {
          transform: scale(1.08);
        }

        .collection-card-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0,0,0,0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.6s ease;
        }

        .collection-card:hover .collection-card-overlay {
          opacity: 1;
        }

        .collection-explore {
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.2em;
          padding: 12px 24px;
          border: 1px solid #fff;
          background: rgba(0,0,0,0.5);
          backdrop-filter: blur(10px);
        }

        .collection-card-title {
          font-size: 24px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: -0.02em;
        }

        .collection-card-desc {
          font-size: 14px;
          color: #666;
          max-width: 320px;
        }

        .loading-state {
          height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: #000;
          gap: 20px;
        }

        .loader-ring {
          width: 40px;
          height: 40px;
          border: 2px solid rgba(255, 62, 0, 0.1);
          border-top-color: var(--accent);
          border-radius: 50%;
          animation: spin 1s infinite linear;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        @media (max-width: 900px) {
          .collections-hero-desc {
            max-width: 100%;
          }
          
          .collection-card {
            grid-column: span 12;
            margin-bottom: 40px;
          }
        }
      `}</style>
    </main>
  );
}
