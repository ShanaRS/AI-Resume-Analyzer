function Navbar() {
  return (
    <nav className="flex items-center justify-between px-10 py-5 bg-white shadow-md">
      <h1 className="text-2xl font-bold text-blue-600">
        AI Resume Analyzer
      </h1>

      <button className="rounded-lg bg-blue-600 px-5 py-2 font-semibold text-white hover:bg-blue-700">
        Upload Resume
      </button>
    </nav>
  );
}

export default Navbar;