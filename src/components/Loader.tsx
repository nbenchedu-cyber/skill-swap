export function Loader({ label = "Loading the exchange" }: { label?: string }) {
  return (
    <div className="page-loader" role="status" aria-label={label}>
      <span className="loader-mark" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </span>
      <span>{label}</span>
    </div>
  );
}
