"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import styles from "./Hero.module.css";

gsap.registerPlugin(useGSAP);

const tickerItems = [
  "JACKETS",
  "SWEATSHIRTS",
  "JEANS",
  "T-SHIRTS",
  "HOODIES",
  "EVERYDAY ESSENTIALS",
];

export default function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const timeline = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      timeline
        .from("[data-hero-kicker]", {
          y: 20,
          autoAlpha: 0,
          duration: 0.6,
        })
        .from(
          "[data-hero-line]",
          {
            y: 55,
            autoAlpha: 0,
            duration: 0.8,
            stagger: 0.12,
          },
          "-=0.3"
        )
        .from(
          "[data-hero-description]",
          {
            y: 20,
            autoAlpha: 0,
            duration: 0.6,
          },
          "-=0.3"
        )
        .from(
          "[data-hero-actions]",
          {
            y: 20,
            autoAlpha: 0,
            duration: 0.6,
          },
          "-=0.3"
        )
        .from(
          "[data-hero-woman]",
          {
            y: 50,
            autoAlpha: 0,
            duration: 1,
          },
          "-=0.7"
        )
        .from(
          "[data-hero-badge]",
          {
            scale: 0.6,
            autoAlpha: 0,
            duration: 0.6,
            ease: "back.out(1.7)",
          },
          "-=0.45"
        )
        .from(
          "[data-hero-man]",
          {
            y: 60,
            autoAlpha: 0,
            duration: 0.9,
          },
          "-=0.5"
        )
        .from(
          "[data-hero-ticker]",
          {
            x: -60,
            autoAlpha: 0,
            duration: 0.7,
          },
          "-=0.4"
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
      {/* LEFT CONTENT */}
      <div className={styles.copy}>
        <p className={styles.kicker} data-hero-kicker>
          NEW COLLECTION 2026
        </p>

        <h1 id="hero-title" className={styles.headline}>
          <span data-hero-line>MADE TO</span>
          <span data-hero-line>STAND OUT</span>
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

      {/* SLANTED TICKER (PASSES BEHIND FOREGROUND ARCH) */}
      <div className={styles.tiltedBanner} data-hero-ticker aria-hidden="true">
        <div className={styles.tickerTrack}>
          {[0, 1, 2, 3].map((group) => (
            <div className={styles.tickerGroup} key={group}>
              {tickerItems.map((item, index) => (
                <span className={styles.tickerItem} key={`${group}-${index}`}>
                  {item}
                  <span className={styles.star}>✱</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* IMAGERY COMPOSITION */}
      <div className={styles.visuals} aria-hidden="true">
        {/* WOMAN ARCH (BACKGROUND RIGHT) */}
        <div className={styles.womanArch} data-hero-woman>
          <Image
            src="/hero/hero2.jpg"
            alt="Woman seated in studio"
            fill
            priority
            sizes="(max-width: 768px) 60vw, (max-width: 1200px) 45vw, 38vw"
            className={styles.archImage}
          />
        </div>

        {/* CIRCULAR BADGE OVERLAPPING WOMAN'S ARCH */}
        <a
          href="#shop"
          className={styles.badge}
          data-hero-badge
          aria-label="Shop the look"
        >
          <span className={styles.badgeText}>
            SHOP THE
            <br />
            LOOK ↗
          </span>
        </a>

        {/* MAN ARCH (FOREGROUND CENTER-RIGHT WITH WHITE BORDER) */}
        <div className={styles.manArch} data-hero-man>
          <Image
            src="/hero/hero1.jpg"
            alt="Man seated on folding chair"
            fill
            priority
            sizes="(max-width: 768px) 45vw, (max-width: 1200px) 30vw, 24vw"
            className={styles.archImage}
          />
        </div>
      </div>
    </section>
  );
}
