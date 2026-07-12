type SkillBadgeProps = {
  skill: string;
  type: "matched" | "missing";
};

function SkillBadge({ skill, type }: SkillBadgeProps) {
  const bg =
    type === "matched"
      ? "bg-green-100 text-green-700"
      : "bg-red-100 text-red-700";

  const icon = type === "matched" ? "✅" : "❌";

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-medium ${bg}`}
    >
      {icon}
      {skill}
    </span>
  );
}

export default SkillBadge;