export default function SectionHeading({ title, description }) {
  return (
    <div className="mb-10 max-w-2xl">
      <h2 className="text-3xl sm:text-4xl">{title}</h2>
      {description && <p className="mt-3 text-muted">{description}</p>}
    </div>
  );
}
