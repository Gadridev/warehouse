export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-steel-700">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-6 sm:flex-row sm:px-8">
        <p className="font-display text-xs uppercase tracking-[0.1em] text-concrete-500">
          WarehouseOS
        </p>
        <p className="font-mono text-[11px] text-concrete-500">© {year} — dock &amp; stock ops</p>
      </div>
    </footer>
  );
}
