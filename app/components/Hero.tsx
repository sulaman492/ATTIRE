"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import styles from "./Hero.module.css";

gsap.registerPlugin(useGSAP);

const tickerItems = [
  "EVERYDAY ESSENTIALS",
  "JACKETS",
  "SWEATSHIRTS",
  "JEANS",
  "T-SHIRTS",
  "HOODIES",
];

function TickerGroup({ groupKey }: { groupKey: number }) {
  return (
    <div className={styles.tickerGroup}>
      {tickerItems.map((item, index) => (
        <span className={styles.tickerItem} key={`${groupKey}-${index}`}>
          <span>{item}</span>
          <span className={styles.bullet} aria-hidden="true">
            •
          </span>
        </span>
      ))}
    </div>
  );
}

export default function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      const timeline = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      timeline
        .from("[data-hero-kicker]", {
          y: 18,
          autoAlpha: 0,
          duration: 0.55,
          clearProps: "transform,opacity",
        })
        .from(
          "[data-hero-line]",
          {
            y: 48,
            autoAlpha: 0,
            duration: 0.75,
            stagger: 0.12,
            clearProps: "transform,opacity",
          },
          "-=0.3"
        )
        .from(
          "[data-hero-description]",
          {
            y: 18,
            autoAlpha: 0,
            duration: 0.55,
            clearProps: "transform,opacity",
          },
          "-=0.35"
        )
        .from(
          "[data-hero-actions]",
          {
            y: 18,
            autoAlpha: 0,
            duration: 0.55,
            clearProps: "transform,opacity",
          },
          "-=0.35"
        )
        .from(
          "[data-hero-visual]",
          {
            scale: 1.03,
            autoAlpha: 0,
            duration: 0.9,
            clearProps: "transform,opacity",
          },
          0.1
        )
        .from(
          "[data-hero-ticker]",
          {
            y: 16,
            autoAlpha: 0,
            duration: 0.55,
            clearProps: "transform,opacity",
          },
          "-=0.45"
        );
    },
    { scope: heroRef }
  );

  return (
    <section
      ref={heroRef}
      className={styles.hero}
      aria-labelledby="hero-title"
    >
      {/* LEFT PANEL BACKGROUND */}
      <div className={styles.leftPanel} aria-hidden="true" />

      {/* RIGHT PHOTOGRAPHY PANEL */}
      <div className={styles.rightPanel} data-hero-visual>
        <Image
          src="/hero/main7.png"
          alt="Male and female models wearing ATTIRE monochrome essentials"
          fill
          preload
          sizes="(max-width: 899px) 100vw, 44vw"
          className={styles.heroImage}
        />
      </div>

      {/* LEFT CONTENT */}
      <div className={styles.copy}>
        <p className={styles.kicker} data-hero-kicker>
          NEW COLLECTION 2026
        </p>

        <h1 id="hero-title" className={styles.headline}>
          <span data-hero-line>MADE TO</span>
          <span data-hero-line className={styles.overlapLine}>
            STAND OUT
          </span>
        </h1>

        <p className={styles.description} data-hero-description>
          Everyday essentials. Elevated style.
          <br />
          Find pieces that feel like you.
        </p>

        <div className={styles.actions} data-hero-actions>
          <a href="#shop" className={styles.cta}>
            <span>SHOP COLLECTION</span>
            <span className={styles.ctaArrow} aria-hidden="true">
              ↗
            </span>
          </a>
        </div>
      </div>

      {/* HORIZONTAL MARQUEE (BOTTOM OF LEFT PANEL) */}
      <div className={styles.ticker} data-hero-ticker aria-hidden="true">
        <div className={styles.tickerTrack}>
          <div className={styles.tickerHalf}>
            <TickerGroup groupKey={0} />
            <TickerGroup groupKey={1} />
          </div>
          <div className={styles.tickerHalf}>
            <TickerGroup groupKey={2} />
            <TickerGroup groupKey={3} />
          </div>
        </div>
      </div>
    </section>
  );
}
