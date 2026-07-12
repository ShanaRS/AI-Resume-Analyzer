type ProgressBarProps = {
  score: number;
};

function ProgressBar({ score }: ProgressBarProps) {
  return (
    <div className="mt-6 w-full">

      <div className="h-5 overflow-hidden rounded-full bg-gray-300">

        <div
          className="h-full rounded-full bg-blue-600 transition-all duration-700"
          style={{ width: `${score}%` }}
        ></div>

      </div>

    </div>
  );
}

export default ProgressBar;