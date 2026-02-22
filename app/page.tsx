
export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <div className="max-w-3xl text-center">
        <h1 className="text-5xl font-bold tracking-tight">
          JAI GURU <span className="text-yellow-400">LOOP</span>
        </h1>

        <p className="mt-4 text-lg text-white/80">
          One platform for Construction Needs — Machines, Materials, Manpower & Waste.
        </p>

        <div className="mt-8 flex gap-4 justify-center flex-wrap">
          <button className="px-6 py-3 rounded-xl bg-yellow-400 text-black font-semibold">
            Book a Solution
          </button>
          <button className="px-6 py-3 rounded-xl border border-white/20 text-white">
            Vendor Join (Loop Certified)
          </button>
          <button className="px-6 py-3 rounded-xl border border-white/20 text-white">
            Admin Login
          </button>
        </div>

        <p className="mt-10 text-sm text-white/50">
          Thrissur • Kerala • Jai Guru Loop
        </p>
      </div>
    </main>
  );
}