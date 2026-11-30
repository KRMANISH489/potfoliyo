/** Short route fallback. No timer and no animation library, so it does not hold the page. */
export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a0a0f]">
      <div className="h-9 w-9 animate-spin rounded-full border-2 border-white/15 border-t-cyan-400" />
    </div>
  );
}
