import {
  buildTimelineYearGroups,
  type TimelineEntryData,
  type TimelineInputEntry,
  type TimelineYearGroup,
} from './grouping';

interface MicroCMSTimelineItem {
  id: string;
  year: number | string;
  month: number | string;
  day?: number | string | null;
  content: string;
  createdAt?: string;
}

interface MicroCMSListResponse<T> {
  contents: T[];
  totalCount: number;
  offset: number;
  limit: number;
}

interface SortableTimelineEntry extends TimelineEntryData {
  daySort: number;
  order: number;
}

function getEnv(name: string): string {
  const fromImportMeta = (import.meta.env as Record<string, string | undefined>)[name];
  const fromProcess = typeof process !== 'undefined' ? process.env[name] : undefined;
  return (fromImportMeta || fromProcess || '').trim();
}

export function getMicroCMSConfig() {
  const serviceDomain = getEnv('MICROCMS_SERVICE_DOMAIN');
  const apiKey = getEnv('MICROCMS_API_KEY');
  const endpoint = getEnv('MICROCMS_TIMELINE_ENDPOINT') || 'timeline';
  return { serviceDomain, apiKey, endpoint };
}

export function hasMicroCMSConfig(): boolean {
  const { serviceDomain, apiKey } = getMicroCMSConfig();
  return Boolean(serviceDomain && apiKey);
}

function parseDayInfo(rawDay: number | string | null | undefined): {
  label: string;
  sortKey: number;
} {
  if (rawDay === null || rawDay === undefined) {
    return { label: '', sortKey: 0 };
  }
  const str = String(rawDay).trim();
  if (!str) {
    return { label: '', sortKey: 0 };
  }
  const match = str.match(/\d+/);
  if (match) {
    const num = Number.parseInt(match[0], 10);
    // 数値のみ（例: "29"）の場合は "29日" に整形、すでに "29日" 等ならそのまま
    const label = /^\d+$/.test(str) ? `${num}日` : str;
    return { label, sortKey: Number.isNaN(num) ? 0 : num };
  }
  return { label: str, sortKey: 0 };
}

function normalizeLinks(html: string): string {
  return html.replace(/<a\s+([^>]*?)>/gi, (match, attrs: string) => {
    let nextAttrs = attrs;
    if (!/\btarget\s*=/i.test(nextAttrs)) {
      nextAttrs += ' target="_blank"';
    }
    if (!/\brel\s*=/i.test(nextAttrs)) {
      nextAttrs += ' rel="noopener noreferrer"';
    }
    return `<a ${nextAttrs.trim()}>`;
  });
}

export async function fetchTimelineFromMicroCMS(): Promise<TimelineYearGroup[]> {
  const { serviceDomain, apiKey, endpoint } = getMicroCMSConfig();
  if (!serviceDomain || !apiKey) {
    throw new Error('MICROCMS_SERVICE_DOMAIN または MICROCMS_API_KEY が未設定です');
  }

  const limit = 100;
  let offset = 0;
  const allItems: MicroCMSTimelineItem[] = [];

  while (true) {
    const url = new URL(`https://${serviceDomain}.microcms.io/api/v1/${endpoint}`);
    url.searchParams.set('limit', String(limit));
    url.searchParams.set('offset', String(offset));

    const res = await fetch(url.toString(), {
      headers: { 'X-MICROCMS-API-KEY': apiKey },
    });

    if (!res.ok) {
      const detail = await res.text().catch(() => '');
      throw new Error(`microCMS API エラー (${res.status}): ${detail}`);
    }

    const data = (await res.json()) as MicroCMSListResponse<MicroCMSTimelineItem>;
    allItems.push(...data.contents);

    if (allItems.length >= data.totalCount || data.contents.length === 0) {
      break;
    }
    offset += data.contents.length;
  }

  const entries: TimelineInputEntry<SortableTimelineEntry>[] = [];

  allItems.forEach((item, index) => {
    const year = Number.parseInt(String(item.year), 10);
    const month = Number.parseInt(String(item.month), 10);
    if (Number.isNaN(year) || Number.isNaN(month)) return;

    const { label: day, sortKey: daySort } = parseDayInfo(item.day);
    const content = normalizeLinks((item.content || '').trim());
    if (!content) return;

    entries.push({
      year,
      month,
      entry: {
        day,
        content,
        daySort,
        order: index,
      },
    });
  });

  return buildTimelineYearGroups(
    entries,
    (a, b) => a.daySort - b.daySort || a.order - b.order
  );
}
