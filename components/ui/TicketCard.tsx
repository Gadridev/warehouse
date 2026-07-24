import { cn } from "@/lib/utils";

function CornerBracket({ position }: { position: "tl" | "tr" | "bl" | "br" }) {
  const base = "absolute h-4 w-4 border-hazard-500";
  const styles: Record<typeof position, string> = {
    tl: "top-0 left-0 border-t-2 border-l-2",
    tr: "top-0 right-0 border-t-2 border-r-2",
    bl: "bottom-0 left-0 border-b-2 border-l-2",
    br: "bottom-0 right-0 border-b-2 border-r-2",
  };
  return <span className={cn(base, styles[position])} aria-hidden="true" />;
}

interface TicketCardProps {
  ticketNo: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * Signature UI element: an intake-manifest ticket. Framed with crate-stencil
 * corner brackets, a barcode strip, and a ticket number — echoes the paper
 * tickets used to log goods in and out at a loading dock.
 */
export function TicketCard({ ticketNo, children, className }: TicketCardProps) {
  return (
    <div
      className={cn(
        "relative border border-steel-700 bg-steel-900/90 shadow-[0_0_0_1px_rgba(0,0,0,0.3)]",
        "px-6 pb-8 pt-5 sm:px-9 sm:pb-10 sm:pt-6",
        className,
      )}
    >
      <CornerBracket position="tl" />
      <CornerBracket position="tr" />
      <CornerBracket position="bl" />
      <CornerBracket position="br" />

      <div className="mb-5 flex items-center justify-between gap-3">
        <div className="wh-barcode h-4 w-16 shrink-0" />
        <span className="wh-label whitespace-nowrap text-concrete-500">
          Ticket No. {ticketNo}
        </span>
      </div>

      {children}
    </div>
  );
}
