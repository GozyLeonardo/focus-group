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
      className="preloader fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white"
      style={{ position: "fixed", inset: 0, zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", background: "#fff" }}
    >
      <div className="flex flex-col items-center gap-6 px-6 text-center">
        <div className="float rounded-2xl border bg-white p-5 shadow-[0_20px_60px_rgba(7,16,51,.12)]">
          <Image src="/logo.png" alt="Focus Group Limited" width={240} height={64} priority className="h-14 w-auto object-contain"/>
        </div>
        <p className="text-[11px] font-bold tracking-[.25em] uppercase text-slate-500">Simplifying IT for a complex world</p>
        <div className="h-1 w-72 overflow-hidden rounded-full bg-slate-100">
          <div className="preloader-bar h-full rounded-full bg-[#010ed0]" style={{ width: 0, background: "#010ed0" }}/>
        </div>
      </div>
    </div>
  );
}
