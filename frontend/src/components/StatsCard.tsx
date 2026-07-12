type StatsCardProps = {
  title: string;
  value: string | number;
  color: string;
};

function StatsCard({ title, value, color }: StatsCardProps) {
  return (
    <div className="rounded-xl bg-white p-6 shadow-lg text-center border">
      <h3 className="text-lg font-semibold text-gray-500">
        {title}
      </h3>

      <p className={`mt-3 text-4xl font-bold ${color}`}>
        {value}
      </p>
    </div>
  );
}

export default StatsCard;