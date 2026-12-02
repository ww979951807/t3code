import type { SidebarProjectSnapshot } from "../../sidebarProjectGrouping";
import { ChevronDownIcon } from "lucide-react";
import { memo } from "react";

import { cn } from "~/lib/utils";
import { ProjectFavicon } from "../ProjectFavicon";

/**
 * A project group header inside the Settled shelf. Reads like a quieter folder
 * row: favicon, name, trailing count and chevron. The shelf's own toggle stays
 * the collapsible control for the whole section; this header only labels the
 * group, so it renders no interaction of its own.
 */
export const SettledProjectGroupHeader = memo(function SettledProjectGroupHeader(props: {
  group: SidebarProjectSnapshot;
  count: number;
}) {
  return (
    <li
      data-testid="sidebar-settled-group"
      className="relative mt-1 flex h-7 w-full list-none items-center gap-2.5 px-(--sidebar-row-content-inset) text-left"
      aria-label={props.group.displayName}
    >
      <ProjectFavicon project={props.group} className="size-3.5 shrink-0 opacity-80" />
      <span className="min-w-0 flex-1 truncate text-xs font-medium text-sidebar-muted-foreground">
        {props.group.displayName}
      </span>
      <span className="shrink-0 text-xs tabular-nums text-sidebar-muted-foreground">
        {props.count}
      </span>
      <ChevronDownIcon
        aria-hidden
        className={cn("size-3 shrink-0 text-sidebar-muted-foreground/70")}
      />
    </li>
  );
});
