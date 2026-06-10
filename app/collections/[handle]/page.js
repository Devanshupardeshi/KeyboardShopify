"use client";

import { useEffect, useState, useRef, use } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getCollectionByHandle, checkout } from "@/lib/shopify";

export default function CollectionPage({ params }) {
  const { handle } = use(params);
  const [collection, setCollection] = useState(null);
  const [loading, setLoading] = useState(true);
  const containerRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const fetchCollection = async () => {
      setLoading(true);
      const data = await getCollectionByHandle(handle);
      setCollection(data);
      setLoading(false);
    };
    fetchCollection();
  }, [handle]);

  useEffect(() => {
    if (!loading && collection) {
      gsap.registerPlugin(ScrollTrigger);
      
      const ctx = gsap.context(() => {
        // Hero Title Animation
        gsap.from(".collection-hero-title", {
          y: 100,
          opacity: 0,
          duration: 1.2,
          ease: "power4.out"
        });

        // Staggered Product Cards Animation
        gsap.from(cardsRef.current, {
          y: 60,
          opacity: 0,
          duration: 1,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".products-grid",
            start: "top 80%",
          }
        });
      }, containerRef);

      return () => ctx.revert();
    }
  }, [loading, collection]);

  if (loading) {
    return (
      <div className="loading-state">
        <p>Loading Collection...</p>
      </div>
    );
  }

  if (!collection) {
    return (
      <div className="error-state">
        <h1>Collection Not Found</h1>
        <Link href="/" className="btn-primary">Return Home</Link>
      </div>
    );
  }

  return (
    <main ref={containerRef} className="collection-page">
      {/* Editorial Header */}
      <section className="collection-hero">
        <div className="grid-container">
          <div className="col-span-12 hard-left">
            <Link href="/" className="back-link">← Back to Gallery</Link>
            <h1 className="collection-hero-title">{collection.title}</h1>
            <p className="collection-description">{collection.description}</p>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="product-section">
        <div className="grid-container">
          <div className="products-grid col-span-12">
            {collection.products.map((product, index) => (
              <div 
                key={product.id} 
                className="product-card"
                ref={el => cardsRef.current[index] = el}
              >
                <div className="product-image-wrap">
                  <Image 
                    src={product.images.edges[0]?.node.url || "/assets/placeholder.png"} 
                    alt={product.title}
                    width={500}
                    height={600}
                    className="product-image"
                  />
                </div>
                <div className="product-info">
                  <h3 className="product-title">{product.title}</h3>
                  <p className="product-price">
                    ${parseFloat(product.priceRange.minVariantPrice.amount).toFixed(2)}
                  </p>
                  <button 
                    className="btn-buy-now"
                    onClick={async () => {
                      const url = await checkout(product.variants.edges[0].node.id);
                      if (url) window.location.href = url;
                    }}
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style jsx>{`
        .collection-page {
          background: #000;
          min-height: 100vh;
          padding-top: 120px;
        }

        .collection-hero {
          padding-bottom: 80px;
        }

        .back-link {
          display: inline-block;
          color: var(--accent);
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          margin-bottom: 40px;
          text-decoration: none;
          font-weight: 700;
        }

        .collection-hero-title {
          font-size: clamp(40px, 8vw, 120px);
          line-height: 0.9;
          margin-bottom: 24px;
        }

        .collection-description {
          max-width: 600px;
          font-size: 18px;
          color: #999;
          margin-bottom: 40px;
        }

        .loading-state, .error-state {
          height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: #000;
          color: #fff;
        }

        .error-state h1 {
          margin-bottom: 24px;
        }
      `}</style>
    </main>
  );
}
