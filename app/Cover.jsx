export default function Cover({ project: p, large = false }) {
  return (
    <div className={"cover " + p.slug + (large ? " full" : "")}>
      <div className="window">
        <div className="bar" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <img
          loading={large ? "eager" : "lazy"}
          src={p.image}
          alt={p.imageAlt}
          width="1000"
          height="625"
        />
      </div>
    </div>
  );
}
