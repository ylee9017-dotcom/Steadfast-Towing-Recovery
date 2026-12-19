type ImagePlaceholderProps = {
  filename: string;
  width: number;
  height: number;
  alt: string;
  page: string;
  subject: string;
  caption?: string;
  responsive?: boolean;
  mobileFilename?: string;
  sizes?: string;
};

/**
 * Renders self-hosted WebP sources with a matching JPG fallback. The initial
 * files are visible navy/orange placeholder assets; replacing each source with
 * approved photography preserves the layout, dimensions and responsive markup.
 */
export function ImagePlaceholder({
  filename,
  width,
  height,
  alt,
  page,
  subject,
  caption,
  responsive = false,
  mobileFilename,
  sizes,
}: ImagePlaceholderProps) {
  const src = `/images/${filename}`;
  const srcSet = responsive
    ? `/images/${filename.replace(/\.webp$/, "-768.webp")} 768w, /images/${filename.replace(/\.webp$/, "-1280.webp")} 1280w, ${src} 1920w`
    : `${src} ${width}w`;
  const jpgFallback = `/images/${filename.replace(/\.webp$/, ".jpg")}`;
  const htmlComment = `<!-- IMAGE: ${filename} | ${width}x${height} | ${page} | ${subject} -->`;

  return (
    <figure
      className={`image-placeholder${responsive ? " image-placeholder--hero" : ""}`}
      data-width={width}
      data-height={height}
      data-srcset={srcSet}
      data-mobile-crop={mobileFilename}
      data-sizes={sizes}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      <picture>
        {responsive && mobileFilename ? (
          <>
            <source media="(max-width: 760px)" type="image/webp" srcSet={`/images/${mobileFilename}`} />
            <source media="(max-width: 760px)" type="image/jpeg" srcSet={`/images/${mobileFilename.replace(/\.webp$/, ".jpg")}`} />
          </>
        ) : null}
        <source type="image/webp" srcSet={srcSet} sizes={sizes} />
        <source type="image/jpeg" srcSet={responsive ? srcSet.replace(/\.webp/g, ".jpg") : jpgFallback} sizes={sizes} />
        <img
          src={jpgFallback}
          width={width}
          height={height}
          alt={alt}
          loading={responsive ? "eager" : "lazy"}
          decoding="async"
          sizes={sizes}
          fetchPriority={responsive ? "high" : "auto"}
        />
      </picture>
      <span className="sr-only" aria-hidden="true" dangerouslySetInnerHTML={{ __html: htmlComment }} />
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}
