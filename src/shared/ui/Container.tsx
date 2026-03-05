import type { ReactNode } from "react";

export function Container({ children }: { children: ReactNode }) {
  return (
    <div style={{ maxWidth: 980, margin: "0 auto", padding: "24px 16px" }}>
      {children}
    </div>
  );
}
