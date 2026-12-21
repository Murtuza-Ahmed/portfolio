/**
 * Site loading state — mono forge style instead of a bare spinner.
 * Rendered inside the (site) layout, so nav/footer stay in place.
 */
export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="forge-section flex min-h-[50vh] items-center"
    >
      <p className="font-mono text-sm font-semibold text-forge-mute">
        loading
        <span aria-hidden="true" className="animate-pulse text-forge-amber">
          …
        </span>
      </p>
    </div>
  );
}
