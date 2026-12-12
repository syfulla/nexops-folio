import type { ExperienceItem } from "@/config/types";

function parseYearMonth(value: string): number | null {
  const match = /^(\d{4})-(\d{2})$/.exec(value.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  if (month < 1 || month > 12) return null;
  return year * 12 + (month - 1);
}

/**
 * Calculates total completed years of work experience from `work` items,
 * merging overlapping date ranges so concurrent/overlapping roles aren't double-counted.
 */
export function calculateWorkExperienceYears(
  items: ExperienceItem[],
  now: Date = new Date()
): number {
  const currentMonthIndex = now.getFullYear() * 12 + now.getMonth();

  const intervals: [number, number][] = [];
  for (const item of items) {
    if (item.type !== "work" || !item.startDate) continue;
    const start = parseYearMonth(item.startDate);
    if (start === null) continue;

    const end =
      !item.endDate || item.endDate.toLowerCase() === "present"
        ? currentMonthIndex
        : parseYearMonth(item.endDate);
    if (end === null || end < start) continue;

    intervals.push([start, end]);
  }

  if (intervals.length === 0) return 0;

  intervals.sort((a, b) => a[0] - b[0]);
  const merged: [number, number][] = [intervals[0]];

  for (let i = 1; i < intervals.length; i++) {
    const [start, end] = intervals[i];
    const last = merged[merged.length - 1];
    if (start <= last[1] + 1) {
      last[1] = Math.max(last[1], end);
    } else {
      merged.push([start, end]);
    }
  }

  let totalMonths = 0;
  for (const [start, end] of merged) {
    totalMonths += end - start + 1;
  }

  return Math.floor(totalMonths / 12);
}

/**
 * Resolves the Experience highlight value.
 * Auto-increments based on calculated work experience, using the config value
 * only if it is higher than the calculated years.
 */
export function resolveExperienceValue(
  configuredValue: string,
  items: ExperienceItem[],
  now: Date = new Date()
): string {
  const calculatedYears = calculateWorkExperienceYears(items, now);
  if (calculatedYears <= 0) {
    return configuredValue;
  }

  const match = /(\d+)/.exec(configuredValue);
  if (match) {
    const configuredYears = Number(match[1]);
    if (configuredYears > calculatedYears) {
      return configuredValue;
    }
  }

  return `${calculatedYears}+ Years`;
}
