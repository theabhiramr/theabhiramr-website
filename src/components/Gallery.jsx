/**
 * @file Gallery.jsx
 * @description A React component that renders a gallery of images with a lightbox feature.
 * @version 2.4.0
 * @author Abhi Ramachandran
 **/
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { HiXMark, HiChevronLeft, HiChevronRight } from "react-icons/hi2";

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

  const go = useCallback(
    (step) => setCurrentIndex((i) => (i + step + count) % count),
    [count],
  );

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
      <div className="flex items-center justify-between p-4 text-sm text-white/80">
        <span className="font-geist-mono">{`${currentIndex + 1} / ${count}`}</span>
        <button
          ref={closeRef}
          onClick={onClose}
          aria-label="Close gallery"
          className="rounded-full p-2 transition-colors hover:bg-white/10"
        >
          <HiXMark size={22} />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-8 sm:px-16">
        <AnimatePresence mode="wait" initial={false}>
          <motion.img
            key={image.src}
            src={image.src}
            alt={image.alt}
            onClick={stop}
            className="max-h-full max-w-full rounded-lg object-contain shadow-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            drag={count > 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(_, { offset }) => {
              if (offset.x < -60) go(1);
              else if (offset.x > 60) go(-1);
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
    </motion.div>,
    document.body,
  );
}
