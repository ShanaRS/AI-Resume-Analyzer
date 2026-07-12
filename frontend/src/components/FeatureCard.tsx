type FeatureCardProps = {
  title: string;
  description: string;
  emoji: string;
};

function FeatureCard({
  title,
  description,
  emoji,
}: FeatureCardProps) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-lg transition hover:-translate-y-2 hover:shadow-xl">
      <div className="mb-4 text-5xl">{emoji}</div>

      <h3 className="mb-2 text-2xl font-bold">
        {title}
      </h3>

      <p className="text-gray-600">
        {description}
      </p>
    </div>
  );
}

export default FeatureCard;