function Hero() {
  return (
    <section className="mx-auto flex max-w-6xl flex-col items-center px-6 py-24 text-center">

      <h1 className="mb-6 text-6xl font-extrabold leading-tight">
        Build a Resume
        <span className="text-blue-600"> That Gets Interviews</span>
      </h1>

      <p className="max-w-3xl text-xl text-gray-600">
        Upload your resume, compare it with any job description,
        receive an ATS score, discover missing skills,
        and get AI-powered suggestions.
      </p>

      <div className="mt-10 flex gap-5">

        <button className="rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white hover:bg-blue-700">
          Analyze Resume
        </button>

        <button className="rounded-xl border-2 border-blue-600 px-8 py-4 font-semibold text-blue-600 hover:bg-blue-600 hover:text-white">
          Learn More
        </button>

      </div>

    </section>
  );
}

export default Hero;