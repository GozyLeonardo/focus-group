import Image from "next/image";

/**
 * Initial page preloader.
 *
 * Deliberately CSS-only: the progress bar and the fade-out are driven by CSS
 * animations, so they start on first paint instead of waiting for React to
 * hydrate. That removes the old "stuck at 0%" flash and makes the overlay
 * impossible to get stuck.
 */
export default function Preloader(){
  return (
    <div
      className="preloader fixed inset-0 z-[100] flex flex-col items-center justify-center"
      style={{ position: "fixed", inset: 0, zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", background: "var(--bg)" }}
    >
      <div className="flex flex-col items-center gap-6 px-6 text-center">
        <div className="logo-surface float rounded-2xl border border-slate-200 p-4 shadow-[0_20px_60px_rgba(7,16,51,.12)] sm:p-5">
          <Image src="/logo.png" alt="Focus Group Limited" width={240} height={64} priority className="h-11 w-auto object-contain sm:h-14"/>
        </div>
        <p className="text-[11px] font-bold tracking-[.25em] uppercase text-slate-500">Simplifying IT for a complex world</p>
        <div className="h-1 w-56 overflow-hidden rounded-full bg-slate-100 sm:w-72">
          <div className="preloader-bar h-full rounded-full bg-[#201060]" style={{ width: 0, background: "#201060" }}/>
        </div>
      </div>
    </div>
  );
}
