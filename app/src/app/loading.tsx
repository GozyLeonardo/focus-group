import Image from "next/image";
export default function Loading(){
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-5 bg-[#04061a] text-white">
      <div className="logo-surface float rounded-2xl p-4 glow"><Image src="/logo.png" alt="Focus Group Limited" width={220} height={60} priority className="h-12 w-auto object-contain"/></div>
      <div className="h-1.5 w-64 overflow-hidden rounded-full bg-white/15"><div className="h-full w-1/2 aurora animate-pulse"/></div>
      <p className="text-sm text-white/70">Loading Focus Group…</p>
    </div>
  );
}
