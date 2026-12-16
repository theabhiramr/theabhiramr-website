/**
 * @file Gallery.jsx
 * @description A React component that renders a gallery of images with a lightbox feature.
 * @version 1.1.0
 * @author Abhi Ramachandran
 **/
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { HiXMark, HiChevronLeft, HiChevronRight } from "react-icons/hi2";
import { useMediaQuery } from "../hooks/useMediaQuery";

// A soft ease-out so a picked screenshot glides in rather than snapping.
const SLIDE = { duration: 0.4, ease: [0.22, 1, 0.36, 1] };

/**
 * @function Gallery
 * @description Renders a gallery of images with a lightbox feature.
 * @param {Object} props - The component props.
 * @param {Array<Object>} props.images - An array of image objects containing src and alt properties.
 * @param {number} props.startIndex - The index of the image to display first in the lightbox.
 * @param {string} props.title - The title of the gallery
 * @param {Function} props.onClose - A callback function to close the lightbox.
 * @returns {JSX.Element} The rendered gallery component.
 */
export default function Gallery({ images, startIndex = 0, title, onClose }) {
  const [currentIndex, setCurrentIndex] = useState(startIndex);
  const closeRef = useRef(null);
  const count = images.length;
  const image = images[currentIndex];
  const isDesktop = useMediaQuery("(min-width: 640px)");
  const reduceMotion = useReducedMotion();

  const [nav, setNav] = useState({ dir: 0, slide: false });

  const variants = {
    enter: ({ dir, slide }) =>
      slide && !reduceMotion
        ? { opacity: 0, x: dir * 80 }
        : { opacity: 1, x: 0 },
    center: { opacity: 1, x: 0, transition: SLIDE },
    exit: ({ dir, slide }) =>
      slide && !reduceMotion
        ? { opacity: 0, x: dir * -80, transition: SLIDE }
        : { opacity: 0, transition: { duration: 0 } },
  };

  const go = useCallback(
    (step, slide = true) => {
      setNav({ dir: step, slide });
      setCurrentIndex((i) => (i + step + count) % count);
    },
    [count],
  );

  const select = (i) => {
    if (i === currentIndex) return;
    setNav({ dir: Math.sign(i - currentIndex), slide: true });
    setCurrentIndex(i);
  };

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
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  const stop = (e) => e.stopPropagation();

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
          className="ml-auto rounded-full p-2.5 transition-colors hover:bg-white/10"
        >
          <HiXMark size={22} />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-16">
        <AnimatePresence mode="popLayout" initial={false} custom={nav}>
          <motion.img
            key={image.src}
            src={image.src}
            alt={image.alt}
            onClick={stop}
            className="max-h-full max-w-full rounded-lg object-contain shadow-2xl"
            draggable={false}
            custom={nav}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            drag={count > 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={isDesktop ? 0.2 : 0.8}
            onDragEnd={(_, { offset }) => {
              if (offset.x < -60) go(1, false);
              else if (offset.x > 60) go(-1, false);
            }}
          />
        </AnimatePresence>

        {count > 1 && (
          <>
            <button
              onClick={(e) => {
                stop(e);
                go(-1);
              }}
              aria-label="Previous screenshot"
              className="absolute left-2 hidden rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20 sm:left-4 sm:block"
            >
              <HiChevronLeft size={24} />
            </button>
            <button
              onClick={(e) => {
                stop(e);
                go(1);
              }}
              aria-label="Next screenshot"
              className="absolute right-2 hidden rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20 sm:right-4 sm:block"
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
