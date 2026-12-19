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
 * Maps each manifest image slot semantically to one of the generated
 * high-resolution towing & roadside photographs stored in /public/images/photos/.
 */
function resolvePhotoPath(filename: string): string {
  const key = filename.toLowerCase();

  if (key.includes("motorcycle")) {
    return "/images/photos/motorcycle-flatbed-secure.jpg";
  }

  if (
    key.includes("heavy") ||
    key.includes("semi") ||
    key.includes("bus-") ||
    key.includes("box-truck") ||
    key.includes("winch") ||
    key.includes("accident") ||
    key.includes("ditch") ||
    key.includes("mud") ||
    key.includes("recovery") ||
    key.includes("wrecker")
  ) {
    return "/images/photos/heavy-recovery-winch.jpg";
  }

  if (
    key.includes("flat-tire") ||
    key.includes("tire") ||
    key.includes("jack") ||
    key.includes("spare") ||
    key.includes("lockout") ||
    key.includes("keys") ||
    key.includes("door-frame") ||
    key.includes("warning") ||
    key.includes("cones") ||
    key.includes("safety") ||
    key.includes("checklist") ||
    key.includes("diagram")
  ) {
    return "/images/photos/flat-tire-lockout-service.jpg";
  }

  if (
    key.includes("jump-start") ||
    key.includes("jump-pack") ||
    key.includes("battery") ||
    key.includes("fuel") ||
    key.includes("roadside") ||
    key.includes("technician") ||
    key.includes("author") ||
    key.includes("review") ||
    key.includes("customer") ||
    key.includes("thank-you") ||
    key.includes("badge") ||
    key.includes("blog-")
  ) {
    return "/images/photos/roadside-technician-help.jpg";
  }

  if (
    key.includes("dispatch") ||
    key.includes("contact") ||
    key.includes("yard") ||
    key.includes("depot") ||
    key.includes("fleet") ||
    key.includes("manager") ||
    key.includes("map") ||
    key.includes("radar") ||
    key.includes("service-area") ||
    key.includes("faq") ||
    key.includes("price") ||
    key.includes("process") ||
    key.includes("owner") ||
    key.includes("crew") ||
    key.includes("license") ||
    key.includes("request-tow") ||
    key.includes("services-hub") ||
    key.includes("eta-status")
  ) {
    return "/images/photos/dispatch-center-crew.jpg";
  }

  return "/images/photos/hero-tow-night.jpg";
}

export function ImagePlaceholder({
  filename,
  width,
  height,
  alt,
  caption,
  responsive = false,
  sizes,
}: ImagePlaceholderProps) {
  const photoSrc = resolvePhotoPath(filename);

  return (
    <figure
      className={`image-placeholder${responsive ? " image-placeholder--hero" : ""}`}
      data-width={width}
      data-height={height}
      data-source-slot={filename}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      <img
        src={photoSrc}
        width={width}
        height={height}
        alt={alt}
        loading={responsive ? "eager" : "lazy"}
        decoding="async"
        sizes={sizes}
        referrerPolicy="no-referrer"
        fetchPriority={responsive ? "high" : "auto"}
      />
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}
