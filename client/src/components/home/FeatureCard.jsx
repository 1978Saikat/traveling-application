export default function FeatureCard({ feature }) {
  const Icon = feature.icon;

  return (
    <div
      className="
        group
        rounded-2xl
        bg-white
        p-8
        shadow-md
        transition-all
        duration-300
        hover:-translate-y-2
        hover:shadow-xl
    "
    >
      <div className="mb-5 inline-flex rounded-full bg-blue-100 p-4">
        <Icon className="text-3xl text-sky-600" />
      </div>

      <h3 className="mb-3 text-xl font-semibold">{feature.title}</h3>

      <p className="text-gray-600">{feature.description}</p>
    </div>
  );
}
