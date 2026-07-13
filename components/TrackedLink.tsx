"use client";

import type { AnchorHTMLAttributes, MouseEvent } from "react";
import { useCallback } from "react";
import { trackAnalyticsEvent } from "@/lib/analytics";

type TrackedLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  eventName: string;
  eventParams?: Record<string, string | number | boolean | undefined>;
};

export function TrackedLink({
  eventName,
  eventParams,
  onClick,
  ...props
}: TrackedLinkProps) {
  const handleClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      onClick?.(event);

      if (!event.defaultPrevented) {
        trackAnalyticsEvent(eventName, eventParams);
      }
    },
    [eventName, eventParams, onClick],
  );

  return <a {...props} onClick={handleClick} />;
}
