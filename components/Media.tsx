import Image from "next/image";

type Props = {
  src: string;
  alt?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  parallax?: number;
  quality?: number;
};

/** Image that fills its parent (parent needs position:relative + size). */
export default function Media({ src, alt = "", sizes = "100vw", priority, className, parallax, quality }: Props) {
  return (
    <div className={`media ${className ?? ""}`}>
      <div className="media__inner" data-parallax={parallax ?? undefined}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} quality={quality} unoptimized={src.endsWith(".svg") || src.endsWith(".gif")} />
      </div>
    </div>
  );
}
