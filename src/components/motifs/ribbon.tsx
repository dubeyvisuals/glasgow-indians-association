/** Thin saffron, white, green and blue divider. */
export function Ribbon({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`flex h-1.5 w-full ${className}`}>
      <span className="flex-1 bg-saffron" />
      <span className="flex-1 bg-white" />
      <span className="flex-1 bg-green" />
      <span className="flex-1 bg-saltire" />
    </div>
  );
}
