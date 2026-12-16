/**
 * ThemedImage component that displays an image based on the current theme (light or dark).
 * @param {Object} props - The component props.
 * @param {string} props.src - The source URL of the image.
 * @param {string} props.alt - The alt text for the image.
 * @param {string} [props.className] - Additional CSS classes to apply to the image.
 * @returns {JSX.Element} The rendered image element.
 */
export default function ThemedImage({ src, alt, className = "" }) {
  if (typeof src === "string") {
    return <img src={src} alt={alt} className={className} />;
  }

  return (
    <>
      <img src={src.light} alt={alt} className={`${className} dark:hidden`} />
      <img
        src={src.dark}
        alt={alt}
        className={`${className} hidden dark:block`}
      />
    </>
  );
}
