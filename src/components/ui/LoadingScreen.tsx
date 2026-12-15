/** Short route fallback. No timer and no animation library, so it does not hold the page. */
export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#f1f1f1]">
      <div className="h-9 w-9 animate-spin rounded-full border-2 border-black/10 border-t-orange-400" />
    </div>
  );
}
