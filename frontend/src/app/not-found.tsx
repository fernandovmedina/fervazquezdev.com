import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import NotFoundTerminal from "@/components/NotFoundTerminal";

export const metadata: Metadata = {
  title: "404 — ENOENT | Fernando Vazquez",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
      <Navbar base="/" />
      <main className="relative min-h-svh bg-[#0f0f0f] flex flex-col items-center justify-center px-5 pt-28 pb-16 overflow-hidden">
        {/* faint grid, like a network diagram canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(168,85,247,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,0.6) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          }}
        />

        <div className="relative w-full max-w-3xl">
          <div className="text-center mb-10">
            <span className="text-xs font-bold tracking-[0.2em] text-violet-400/70 uppercase">
              — HTTP/2 404 · errno 2 —
            </span>
            <h1 className="font-display font-semibold text-white text-6xl md:text-8xl mt-3 tracking-tight">
              404<span className="text-violet-400">:</span> ENOENT
            </h1>
            <p className="text-base text-gray-400 mt-4 max-w-lg mx-auto">
              No such file or directory. The packet left, but the route ended somewhere between here and nowhere.
            </p>
          </div>

          <NotFoundTerminal />

          <ManEntry />
        </div>
      </main>
    </>
  );
}

function ManEntry() {
  return (
    <section
      aria-label="Reference"
      className="mt-6 rounded-xl border border-white/5 bg-white/[0.02] px-5 py-4 font-mono text-xs md:text-[13px] leading-relaxed text-gray-400"
    >
      <div className="flex justify-between text-gray-500">
        <span>ERRNO(3)</span>
        <span className="hidden sm:inline">Linux Programmer&apos;s Manual</span>
        <span>ERRNO(3)</span>
      </div>
      <p className="mt-3 font-bold text-gray-300">NAME</p>
      <p className="pl-6">ENOENT — No such file or directory (POSIX.1-2001)</p>
      <p className="mt-2 font-bold text-gray-300">DESCRIPTION</p>
      <p className="pl-6">
        Typically, this error results when a specified pathname does not exist, or one of the components in the
        directory prefix of a pathname does not exist. See also <span className="text-violet-300">RFC 9110 §15.5.5</span>{" "}
        — <em>404 Not Found</em>.
      </p>
    </section>
  );
}
