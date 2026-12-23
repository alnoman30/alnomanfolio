import { doodleSvg, type DoodleName } from "@/lib/doodles";

/** A round doodle face that blinks and looks at the pointer (lib/site/doodle-faces.ts, styles/doodles.css). */
export default function DoodleFace({ name, className = "" }: { name: DoodleName; className?: string }) {
  return (
    <span
      className={`dface dface--${name} ${className}`.trim()}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: doodleSvg(name) }}
    />
  );
}
