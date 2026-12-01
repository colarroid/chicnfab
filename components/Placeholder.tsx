// Grey stand-in for every image until real photos are added.
export default function Placeholder({ className = "", label }: { className?: string; label?: string }) {
  return (
    <div className={`ph ${className}`} role="img" aria-label={label ?? "Image coming soon"}>
      {label ? <span>{label}</span> : null}
    </div>
  );
}
