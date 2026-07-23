export default function FeatureCard({ feature }) {
  const Icon = feature.icon;

  return (
    <div
      className="
        group
        rounded-2xl
        bg-white
        p-5 md:p-8
        shadow-md
        transition-all
        duration-300
        hover:-translate-y-2
        hover:shadow-xl
      "
    >
      <div className="mb-4 flex items-center gap-3">
        <div className="inline-flex rounded-full bg-blue-100 p-3">
          <Icon className="text-xl md:text-3xl text-sky-600" />
        </div>

        <h3 className="text-lg md:text-xl font-semibold">{feature.title}</h3>
      </div>

      <p className="text-sm md:text-base text-gray-600">
        {feature.description}
      </p>
    </div>
  );
}
