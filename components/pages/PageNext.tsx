/* The way on at the end of every page: the next page of the menu, set like a link in the menu panel. */
import DoodleFace from "@/components/site/DoodleFace";
import { HOME, nextPage, type PagePath } from "@/lib/pages";

export default function PageNext({ path }: { path: PagePath }) {
  const next = nextPage(path);
  return (
    <nav className="pnext" aria-label="Next page">
      <a href={next.href} data-cursor="Open">
        <span className="pnext__k">{next.href === HOME.href ? "That was the last page. Back to" : "Next page"}</span>
        <span className="pnext__w">
          {next.label}
          <DoodleFace name={next.face} />
        </span>
      </a>
    </nav>
  );
}
