"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { doctorskarur } from "@/constants/doctorDetails";
import doctorsBackground from "@/assets/home/bg-pattern.svg";
import styles from "./KarurDoctors.module.css";

const slideCount = doctorskarur.length;
const autoplayDelay = 4000;

const controlStyle =
  "inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:opacity-40";

function getCardStep(track) {
  const first = track.firstElementChild;
  const second = first?.nextElementSibling;
  return second ? second.offsetLeft - first.offsetLeft : track.clientWidth;
}

export default function KarurDoctors() {
  const carousel = useRef(null);
  const panel = useRef(null);
  const isPanelInView = useInView(panel);
  const [visibleCards, setVisibleCards] = useState({ first: 0, count: 1 });
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const reduceMotion = useReducedMotion();
  const { first, count } = visibleCards;
  const last = Math.min(visibleCards.first + visibleCards.count, slideCount);

  const updateVisibleCards = useCallback((track) => {
    const step = getCardStep(track);
    if (!step) return;
    const count = Math.max(1, Math.round(track.clientWidth / step));
    const first = Math.max(
      0,
      Math.min(Math.round(track.scrollLeft / step), slideCount - count)
    );
    setVisibleCards((current) =>
      current.first === first && current.count === count ? current : { first, count }
    );
  }, []);

  useEffect(() => {
    const track = carousel.current;
    updateVisibleCards(track);
    const observer = new ResizeObserver(() => updateVisibleCards(track));
    observer.observe(track);
    return () => observer.disconnect();
  }, [updateVisibleCards]);

  useEffect(() => {
    if (!isPanelInView || reduceMotion || isHovered || hasFocus || count >= slideCount) return;

    const track = carousel.current;
    const timer = window.setInterval(() => {
      const currentPanel = panel.current;
      if (document.hidden || currentPanel.contains(document.activeElement) || track.matches(":active")) return;

      const step = getCardStep(track);
      const current = Math.round(track.scrollLeft / step);
      const atEnd = current >= slideCount - count;
      track.scrollTo({
        left: atEnd ? 0 : (current + 1) * step,
        behavior: atEnd ? "instant" : "smooth",
      });
    }, autoplayDelay);

    return () => window.clearInterval(timer);
  }, [count, first, hasFocus, isHovered, isPanelInView, reduceMotion]);

  function scrollCards(direction) {
    const track = carousel.current;
    if (!track) return;
    track.scrollBy({
      left: direction * getCardStep(track),
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }

  return (
    <section
      id="doctors"
      aria-labelledby="karur-doctors-heading"
      className="mx-auto max-w-[96rem] px-3 py-8 sm:px-5 sm:py-10 lg:px-7"
    >
      <motion.div
        ref={panel}
        onPointerEnter={(event) => setIsHovered(event.pointerType !== "touch")}
        onPointerLeave={() => setIsHovered(false)}
        onFocusCapture={() => setHasFocus(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setHasFocus(false);
        }}
        initial={reduceMotion ? false : { opacity: 0.78, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="relative isolate rounded-3xl bg-[#142250] bg-cover bg-center bg-no-repeat px-4 py-7 text-white sm:px-7 sm:py-9 lg:px-8 lg:py-10"
        style={{ backgroundImage: "url(" + doctorsBackground.src + ")" }}
      >
        <div aria-hidden="true" className={styles.backgroundMotion} data-active={isPanelInView}>
          <span className={styles.glow} />
          <span className={styles.cross} />
          <span className={styles.cross} />
          <span className={styles.cross} />
        </div>

        <div className="mx-auto max-w-2xl text-center">
          <h2 id="karur-doctors-heading" className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-bold text-[#2b3990]">
            Meet Our Specialists
          </h2>
          {/* <h2
            id="karur-doctors-heading"
            className="mt-3 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl lg:text-4xl"
          >
            Our Multi-Specialty Experts
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-white sm:text-base">
            Book your appointment with the best specialists for all of your health concerns.
          </p> */}
        </div>

        <ul
          id="karur-doctor-slides"
          ref={carousel}
          tabIndex={0}
          aria-label="Karur doctor profiles"
          onScroll={(event) => updateVisibleCards(event.currentTarget)}
          className="relative mx-auto mt-6 grid w-full max-w-sm auto-cols-[100%] grid-flow-col gap-4 overflow-x-auto rounded-2xl snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:mt-8 sm:max-w-none sm:auto-cols-[calc((100%_-_1rem)/2)] lg:auto-cols-[calc((100%_-_3rem)/4)]"
        >
          {doctorskarur.map((doctor) => (
            <li key={doctor.id} className="min-w-0 snap-start overflow-hidden rounded-2xl bg-white">
              <article className="flex h-full flex-col">
                <div className="relative aspect-[7/6] w-full bg-[#e7effd]">
                  <Image
                    src={doctor.image}
                    alt={doctor.name}
                    fill
                    sizes="(min-width: 1536px) 340px, (min-width: 1024px) 24vw, (min-width: 576px) 47vw, (min-width: 440px) 384px, calc(100vw - 3.5rem)"
                    className="object-cover object-top"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-1 px-4 py-4 text-left sm:px-4 sm:py-5">
                  <h3 className="text-base font-extrabold leading-snug text-[#2b3990]">
                    {doctor.name}
                  </h3>
                  {doctor.degrees && (
                    <p className="text-sm font-semibold leading-snug text-slate-900">{doctor.degrees}</p>
                  )}
                  <p className="text-sm leading-snug text-slate-700">{doctor.qualification}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>

        {slideCount > visibleCards.count && (
          <div className="mt-5 flex items-center justify-end gap-3">
            <button
              type="button"
              aria-label="Previous slide"
              aria-controls="karur-doctor-slides"
              className={controlStyle + " border-white/60 text-white enabled:hover:bg-white/15"}
              disabled={visibleCards.first === 0}
              onClick={() => scrollCards(-1)}
            >
              <ChevronLeft aria-hidden="true" className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              aria-controls="karur-doctor-slides"
              className={controlStyle + " border-white bg-white text-[#2b3990] enabled:hover:bg-[#eef8ff]"}
              disabled={last === slideCount}
              onClick={() => scrollCards(1)}
            >
              <ChevronRight aria-hidden="true" className="h-5 w-5" />
            </button>
            <p aria-live={hasFocus ? "polite" : "off"} className="sr-only">
              Doctors {visibleCards.first + 1} through {last} of {slideCount}
            </p>
          </div>
        )}
      </motion.div>
    </section>
  );
}
