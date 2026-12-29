import type { ReactNode } from "react";
import { Rangoli } from "@/components/motifs/rangoli";
import { Card } from "./card";

export function EmptyState({
  title,
  children,
  action,
}: {
  title: string;
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <Card className="relative p-6 md:p-10">
      <Rangoli className="absolute -right-16 -bottom-16 size-56 text-saffron opacity-20" />
      <div className="relative max-w-xl">
        <h3 className="text-2xl">{title}</h3>
        <p className="mt-2">{children}</p>
        {action && <div className="mt-6">{action}</div>}
      </div>
    </Card>
  );
}
