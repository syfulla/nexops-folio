"use client";

import { useSyncExternalStore } from "react";
import type { ExperienceItem } from "@/config/types";
import { resolveExperienceValue } from "@/lib/experience";

interface ExperienceValueProps {
  configuredValue: string;
  items: ExperienceItem[];
}

const subscribe = () => () => {};

export function ExperienceValue({
  configuredValue,
  items,
}: ExperienceValueProps) {
  const value = useSyncExternalStore(
    subscribe,
    () => resolveExperienceValue(configuredValue, items),
    () => configuredValue
  );

  return <>{value}</>;
}
