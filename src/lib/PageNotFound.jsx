import { Link } from 'react-router-dom';

export default function PageNotFound() {
  return (
    <div className="brand-page flex min-h-screen items-center justify-center px-6 py-32">
      <div className="brand-panel max-w-lg rounded-[2rem] p-8 text-center md:p-10">
        <span className="brand-chip mb-6">Page unavailable</span>
        <h1 className="text-3xl font-light tracking-tight text-white md:text-4xl">
          This page is not active right now.
        </h1>
        <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
          Use the navigation to continue exploring Ever Ready services, capabilities, and quote options.
        </p>

        <div className="pt-8">
          <Link
            to="/"
            className="inline-flex items-center rounded-full bg-gradient-to-r from-[#9b0b10] to-[#2a0305] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#9b0b10]/25 transition-colors hover:from-[#b30d13] hover:to-[#171717]"
          >
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}
