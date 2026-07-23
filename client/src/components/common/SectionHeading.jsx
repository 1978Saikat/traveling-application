export default function SectionHeading({ badge, title, description }) {
  return (
    <div className="mx-auto mb-16 max-w-3xl text-center">
      {badge && (
        <span
          className="
            inline-block
            rounded-full
            bg-blue-100
            px-4
            py-1.5
            text-sm
            font-semibold
            uppercase
            tracking-widest
            text-sky-600
          "
        >
          {badge}
        </span>
      )}

      <h2 className="mt-5 text-4xl font-bold text-slate-900">{title}</h2>

      <p className="mt-5 text-lg leading-8 text-slate-600">{description}</p>
    </div>
  );
}
