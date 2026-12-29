import type { ReactNode } from "react";
import { Rail } from "./Rail";

/**
 * The opening of a page, with the rail beside it. Everything after it runs full width.
 * `rest` continues the left column, and falls below the rail on small screens.
 */
export function Hero({ children, rest }: { children: ReactNode; rest?: ReactNode }) {
  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_216px] lg:grid-rows-[auto_1fr] lg:gap-x-16">
      <div className="min-w-0">{children}</div>
      <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
        <Rail />
      </div>
      {rest && <div className="min-w-0 lg:col-start-1 lg:row-start-2">{rest}</div>}
    </div>
  );
}
