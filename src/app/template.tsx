/**
 * Page transition. Templates re-mount on every navigation, so the CSS
 * entrance animation replays for each route without blocking first paint.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="animate-page-in">{children}</div>;
}
