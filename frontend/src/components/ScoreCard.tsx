type ScoreCardProps = {
  score: number;
};

function ScoreCard({ score }: ScoreCardProps) {
  let color = "text-red-600";
  let bg = "bg-red-50";

  if (score >= 80) {
    color = "text-green-600";
    bg = "bg-green-50";
  } else if (score >= 60) {
    color = "text-yellow-600";
    bg = "bg-yellow-50";
  }

  return (
    <div className={`rounded-xl p-8 text-center shadow ${bg}`}>
      <h2 className="text-2xl font-bold">
        ATS Score
      </h2>

      <p className={`mt-4 text-7xl font-extrabold ${color}`}>
        {score}%
      </p>
    </div>
  );
}

export default ScoreCard;