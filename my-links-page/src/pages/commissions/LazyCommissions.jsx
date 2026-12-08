import { Component, lazy, Suspense } from "react";

// The Commissions code and styles are only downloaded when they are needed.
const load = () => import("./CommissionsInfo.jsx");
const CommissionsInfo = lazy(() =>
  load().then((module) => ({ default: module.CommissionsInfo })),
);

// Starts the download early, for instance while a link to the tab is hovered.
export function preloadCommissions() {
  // A failure shows up when the tab is opened.
  load().catch(() => {});
}

// Without this, a failed download would blank the whole site. It happens when
// the connection drops, or when a new deploy replaces the files of an open page.
class LoadBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="tab-status" role="alert">
        <p>The commissions page couldn’t load.</p>
        <button onClick={() => window.location.reload()} type="button">
          Reload the page
        </button>
      </div>
    );
  }
}

export default function LazyCommissions(props) {
  return (
    <LoadBoundary>
      <Suspense
        fallback={
          <div className="tab-status" role="status">
            <p>Loading commissions…</p>
          </div>
        }
      >
        <CommissionsInfo {...props} />
      </Suspense>
    </LoadBoundary>
  );
}
