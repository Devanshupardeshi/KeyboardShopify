"use client";

import { useEffect, useState, useRef } from "react";
import Hero from "@/components/Hero";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getProducts, checkout } from "@/lib/shopify";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const sectionRef = useRef(null);
  const keyboardRef = useRef(null);
  const switchRef = useRef(null);

  useEffect(() => {
    // Fetch Shopify products on mount
    const fetchProducts = async () => {
      const data = await getProducts();
      setProducts(data);
    };
    fetchProducts();

    gsap.registerPlugin(ScrollTrigger);
    
    // Refresh to handle dynamic heights
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 500);

    let ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%", // Now using a refined trigger point
          toggleActions: "play none none reverse",
          once: true,
        }
      });

      // Keyboard base reveal
      tl.fromTo(keyboardRef.current, 
        { 
          opacity: 0, 
          scale: 0.8,
          y: 50 
        },
        { 
          opacity: 1, 
          scale: 1, 
          y: 0,
          duration: 1.5, 
          ease: "power4.out" 
        }
      );

      // The "Pop Up" Switch
      tl.fromTo(switchRef.current,
        { 
          opacity: 0, 
          scale: 0,
          y: 100 
        },
        { 
          opacity: 1, 
          scale: 1.2,
          y: -40,
          duration: 1, 
          ease: "back.out(2.5)" 
        },
        "-=0.8"
      );

      tl.to(switchRef.current, {
        scale: 1,
        y: 0,
        duration: 0.5,
        ease: "power2.inOut"
      });

    }, sectionRef);

    return () => {
      clearTimeout(timer);
      ctx.revert();
    };
  }, []);

  return (
    <main>
      <Hero />
      <section ref={sectionRef} className="white-section">
        <div className="section-content grid-container">
          <div className="col-span-8 hard-left entry-text-block">
            <h2 className="section-title">Key to precision</h2>
            <div className="craft-mastery">
              <span className="mastery-tag">Hand-Assembled</span>
              <p className="mastery-text">
                Every component is hand-vetted for surface consistency and acoustic profile. 
                The architecture of the KeyFor is not just built; it is sculpted.
              </p>
            </div>

            <div className="specs-grid">
              <div className="spec-item">
                <span className="spec-label">Material</span>
                <span className="spec-value">Aircraft-Grade Aluminum</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Actuation</span>
                <span className="spec-value">1.5mm Trigger Depth</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Durability</span>
                <span className="spec-value">100M Keystroke Life</span>
              </div>
            </div>

            <button className="btn-conversion">
              Pre-Order Now — $249.00
            </button>
          </div>
        </div>
        <div ref={keyboardRef} className="feature-image-container">
          <Image 
            src="/assets/feature_product.png" 
            alt="Mechanical Keyboard Base" 
            width={1200} 
            height={800} 
            className="feature-product-image"
            priority
          />
          <div ref={switchRef} className="floating-switch-container">
            <Image 
              src="/assets/floating_switch.png" 
              alt="Floating Switch" 
              width={400} 
              height={400} 
              className="floating-switch"
              priority
            />
          </div>
        </div>
      </section>

      {/* NEW PRODUCT SECTION */}
      <section className="product-section">
        <div className="grid-container">
          <div className="col-span-12">
            <h2 className="collection-title">The Collection</h2>
          </div>
          <div className="products-grid col-span-12">
            {products.map((product, index) => (
              <div key={product.id} className="product-card">
                <div className="product-image-wrap">
                  <Image 
                    src={product.images.edges[0].node.url} 
                    alt={product.title}
                    width={500}
                    height={600}
                    className="product-image"
                  />
                </div>
                <div className="product-info">
                  <h3 className="product-title">{product.title}</h3>
                  <p className="product-price">${parseFloat(product.priceRange.minVariantPrice.amount).toFixed(2)}</p>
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
    </main>
  );
}
