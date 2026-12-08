// An image from listArtwork. The browser picks the width that suits `sizes`, and
// only downloads it as it comes near the screen. The width and height keep the
// page from jumping when it arrives.
export default function Artwork({ image, sizes, alt = image.alt }) {
  return (
    <img
      alt={alt}
      decoding="async"
      height={image.height}
      loading="lazy"
      sizes={sizes}
      src={image.src}
      srcSet={image.srcSet}
      width={image.width}
    />
  );
}
