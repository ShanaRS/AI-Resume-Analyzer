import FeatureCard from "./FeatureCard";

function Features() {
  return (
    <section className="mx-auto grid max-w-6xl gap-8 px-6 py-20 md:grid-cols-3">

      <FeatureCard
        emoji="📄"
        title="Resume Upload"
        description="Upload your PDF resume securely."
      />

      <FeatureCard
        emoji="📊"
        title="ATS Score"
        description="Know how well your resume matches a job description."
      />

      <FeatureCard
        emoji="🤖"
        title="AI Feedback"
        description="Receive intelligent suggestions to improve your resume."
      />

    </section>
  );
}

export default Features;