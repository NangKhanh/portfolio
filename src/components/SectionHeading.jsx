import SplitWords from "./motion/SplitWords";

export default function SectionHeading({ index, eyebrow, title, copy }) {
  return (
    <div className="max-w-3xl">
      <p className="eyebrow">
        <span className="text-muted">({index})</span>
        <span className="mx-3 text-muted">/</span>
        {eyebrow}
      </p>
      <h2 className="title mt-6">
        <SplitWords text={title} />
      </h2>
      {copy && <p className="copy mt-6">{copy}</p>}
    </div>
  );
}
