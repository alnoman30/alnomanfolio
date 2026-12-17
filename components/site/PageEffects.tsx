/* Film grain, scroll progress bar and custom cursor */
export default function PageEffects() {
  return (
    <>
    <div className="grain" aria-hidden="true" />
    <div className="progress" aria-hidden="true"><span /></div>
    <div className="cursor" aria-hidden="true">
      <div className="cursor__dot" />
      <div className="cursor__ring"><span className="cursor__label">View</span></div>
    </div>
    </>
  );
}
