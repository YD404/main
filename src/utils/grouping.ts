export interface TimelineEntryData {
  day: string;
  content: string;
}

export interface TimelineYearGroup {
  year: number;
  months: {
    month: number;
    entries: TimelineEntryData[];
  }[];
}

export interface TimelineInputEntry<T extends TimelineEntryData = TimelineEntryData> {
  year: number;
  month: number;
  entry: T;
}

/**
 * 項目を年ごとの昇順グループにまとめる。
 */
export function groupByYear<T>(
  items: Iterable<T>,
  getYear: (item: T) => number | null
): { year: number; items: T[] }[] {
  const yearMap = new Map<number, T[]>();

  for (const item of items) {
    const year = getYear(item);
    if (year === null || Number.isNaN(year)) continue;

    let bucket = yearMap.get(year);
    if (!bucket) {
      bucket = [];
      yearMap.set(year, bucket);
    }
    bucket.push(item);
  }

  return Array.from(yearMap.entries())
    .sort(([a], [b]) => a - b)
    .map(([year, grouped]) => ({ year, items: grouped }));
}

/**
 * 年表エントリを年・月ごとの昇順グループにまとめる。
 */
export function buildTimelineYearGroups<T extends TimelineEntryData>(
  entries: Iterable<TimelineInputEntry<T>>,
  sortEntries?: (a: T, b: T) => number
): TimelineYearGroup[] {
  const yearMap = new Map<number, Map<number, T[]>>();

  for (const { year, month, entry } of entries) {
    if (Number.isNaN(year) || Number.isNaN(month)) continue;

    let monthMap = yearMap.get(year);
    if (!monthMap) {
      monthMap = new Map();
      yearMap.set(year, monthMap);
    }
    let bucket = monthMap.get(month);
    if (!bucket) {
      bucket = [];
      monthMap.set(month, bucket);
    }
    bucket.push(entry);
  }

  return Array.from(yearMap.entries())
    .sort(([a], [b]) => a - b)
    .map(([year, monthMap]) => ({
      year,
      months: Array.from(monthMap.entries())
        .sort(([a], [b]) => a - b)
        .map(([month, monthEntries]) => {
          const ordered = sortEntries ? [...monthEntries].sort(sortEntries) : monthEntries;
          return {
            month,
            entries: ordered.map(({ day, content }) => ({ day, content })),
          };
        }),
    }));
}
