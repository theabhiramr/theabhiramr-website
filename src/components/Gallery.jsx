/**
 * @file Gallery.jsx
 * @description A React component that renders a gallery of images with a lightbox feature.
 * @version 1.3.0
 * @author Abhi Ramachandran
 **/
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { motion, useReducedMotion } from "framer-motion";
import { HiXMark, HiChevronLeft, HiChevronRight } from "react-icons/hi2";

/**
 * @function Gallery
 * @description Renders a gallery of images with a lightbox feature. The screenshots sit
 * side by side in a native scroll-snap track, so swiping (touch or trackpad) uses the
 * browser's own momentum and settles on one screenshot at a time. It loops: a copy of
 * the last screenshot sits before the first and a copy of the first after the last, and
 * once scrolling stops on a copy the track jumps (invisibly) to the real screenshot.
 * @param {Object} props - The component props.
 * @param {Array<Object>} props.images - An array of image objects containing src and alt properties.
 * @param {number} props.startIndex - The index of the image to display first in the lightbox.
 * @param {string} props.title - The title of the gallery
 * @param {Function} props.onClose - A callback function to close the lightbox.
 * @returns {JSX.Element} The rendered gallery component.
 */
export default function Gallery({ images, startIndex = 0, title, onClose }) {
  const [currentIndex, setCurrentIndex] = useState(startIndex);
  const indexRef = useRef(startIndex);
  const trackRef = useRef(null);
  const closeRef = useRef(null);
  const count = images.length;
  const reduceMotion = useReducedMotion();

  // Track order when looping: [copy of last, ...images, copy of first].
  const loop = count > 1;
  const offset = loop ? 1 : 0; // track position of the real first screenshot
  const slides = loop
    ? [
        { ...images[count - 1], copy: "start" },
        ...images,
        { ...images[0], copy: "end" },
      ]
    : images;

  const trackPos = () => {
    const track = trackRef.current;
    return track?.clientWidth
      ? Math.round(track.scrollLeft / track.clientWidth)
      : 0;
  };

  // Scroll the track to a slide position (copies included).
  const scrollToSlide = useCallback(
    (pos, smooth = true) => {
      const track = trackRef.current;
      if (!track) return;
      const target = Math.max(0, Math.min(count + 2 * offset - 1, pos));
      track.scrollTo({
        left: target * track.clientWidth,
        behavior: smooth && !reduceMotion ? "smooth" : "instant",
      });
    },
    [count, offset, reduceMotion],
  );

  const scrollToIndex = useCallback(
    (i, smooth = true) => scrollToSlide(i + offset, smooth),
    [scrollToSlide, offset],
  );

  const settle = useCallback(() => {
    if (!loop) return;
    const pos = trackPos();
    if (pos === 0) scrollToSlide(count, false);
    else if (pos === count + 1) scrollToSlide(1, false);
  }, [loop, count, scrollToSlide]);

  const go = useCallback(
    (step) => {
      settle();
      scrollToSlide(trackPos() + step);
    },
    [settle, scrollToSlide],
  );

  const select = (i) => {
    settle();
    const current = indexRef.current;
    if (loop && current === count - 1 && i === 0) scrollToSlide(count + 1);
    else if (loop && current === 0 && i === count - 1) scrollToSlide(0);
    else scrollToIndex(i);
  };

  const handleScroll = () => {
    if (!trackRef.current?.clientWidth) return;
    const i = (trackPos() - offset + count) % count;
    if (i !== indexRef.current) {
      indexRef.current = i;
      setCurrentIndex(i);
    }
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!loop || !track) return;
    if ("onscrollend" in window) {
      track.addEventListener("scrollend", settle);
      return () => track.removeEventListener("scrollend", settle);
    }
    let timer;
    const onScroll = () => {
      clearTimeout(timer);
      timer = setTimeout(settle, 120);
    };
    track.addEventListener("scroll", onScroll);
    return () => {
      clearTimeout(timer);
      track.removeEventListener("scroll", onScroll);
    };
  }, [loop, settle]);

  useLayoutEffect(() => {
    scrollToIndex(startIndex, false);
  }, [startIndex, scrollToIndex]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new ResizeObserver(() =>
      scrollToIndex(indexRef.current, false),
    );
    observer.observe(track);
    return () => observer.disconnect();
  }, [scrollToIndex]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    const prevFocus = document.activeElement;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus();
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        go(-1);
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        go(1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  const stop = (e) => e.stopPropagation();
  const arrow =
    "absolute top-1/2 hidden -translate-y-1/2 rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20 sm:block";

  return createPortal(
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${title} screenshots`}
      className="fixed inset-0 z-[100] flex flex-col bg-black/90 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <div className="flex items-center justify-end p-4 text-white/80">
        <button
          ref={closeRef}
          onClick={onClose}
          aria-label="Close gallery"
          className="rounded-full p-2.5 transition-colors hover:bg-white/10"
        >
          <HiXMark size={22} />
        </button>
      </div>

      <div className="relative min-h-0 flex-1">
        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="flex h-full snap-x snap-mandatory overflow-x-auto overflow-y-hidden overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {slides.map((img, pos) => (
            <div
              key={img.copy ? `${img.src}-copy-${img.copy}` : img.src}
              className="flex h-full w-full shrink-0 snap-center snap-always items-center justify-center px-4 sm:px-16"
              aria-hidden={Boolean(img.copy) || pos - offset !== currentIndex}
            >
              <img
                src={img.src}
                alt={img.copy ? "" : img.alt}
                onClick={stop}
                draggable={false}
                loading={
                  img.copy || Math.abs(pos - offset - startIndex) <= 1
                    ? "eager"
                    : "lazy"
                }
                className="max-h-full max-w-full rounded-lg object-contain shadow-2xl select-none"
              />
            </div>
          ))}
        </div>

        {count > 1 && (
          <>
            <button
              onClick={(e) => {
                stop(e);
                go(-1);
              }}
              aria-label="Previous screenshot"
              className={`${arrow} left-2 sm:left-4`}
            >
              <HiChevronLeft size={24} />
            </button>
            <button
              onClick={(e) => {
                stop(e);
                go(1);
              }}
              aria-label="Next screenshot"
              className={`${arrow} right-2 sm:right-4`}
            >
              <HiChevronRight size={24} />
            </button>
          </>
        )}
      </div>

      {count > 1 && (
        <div
          className="overflow-x-auto px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] sm:pt-4 sm:pb-6"
          onClick={stop}
        >
          <div className="mx-auto flex w-max gap-2">
            {images.map((img, i) => (
              <button
                key={img.src}
                aria-label={`Show screenshot ${i + 1} of ${count}`}
                aria-current={i === currentIndex}
                onClick={() => select(i)}
                className={`aspect-video w-16 shrink-0 cursor-pointer overflow-hidden rounded-md ring-2 transition duration-300 sm:w-24 ${
                  i === currentIndex
                    ? "opacity-100 ring-white"
                    : "opacity-40 ring-transparent hover:opacity-70"
                }`}
              >
                <img
                  src={img.src}
                  alt=""
                  draggable={false}
                  className="h-full w-full object-cover object-top"
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </motion.div>,
    document.body,
  );
}
