/* PAGE TRANSITION
   The menu panel's grid, over the whole screen: meteors draw it over the page you leave,
   and on the next page they take it away again, which uncovers that page piece by piece.
   Behaviour: lib/site/page-cover.ts · Styles: styles/page-cover.css */
export default function PageCover() {
  return (
    <div className="cover" id="page-cover" aria-hidden="true">
      <canvas className="cover__grid" />
    </div>
  );
}
