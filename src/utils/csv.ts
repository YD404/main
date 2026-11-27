import fs from 'node:fs';
import path from 'node:path';
import Papa from 'papaparse';
import {
  buildTimelineYearGroups,
  groupByYear,
  type TimelineInputEntry,
  type TimelineYearGroup,
} from './grouping';

export type { TimelineYearGroup };

export interface TimelineRow {
  年: string;
  月: string;
  日: string;
  内容: string;
}

export interface LifeVideoRow {
  年: string;
  タイトル: string;
  説明: string;
  カテゴリ: string;
  動画URL1: string;
  動画URL2: string;
}

export interface LifeVideoItem {
  title: string;
  description: string;
  category: string;
  urls: string[];
}

export interface LifeVideoYearGroup {
  year: number;
  items: LifeVideoItem[];
}

function readCsv<T>(relativePath: string): T[] {
  const fullPath = path.resolve(process.cwd(), relativePath);
  const raw = fs.readFileSync(fullPath, 'utf-8');
  const parsed = Papa.parse<T>(raw, {
    header: true,
    skipEmptyLines: true,
  });
  return parsed.data;
}

export function loadTimeline(): TimelineYearGroup[] {
  const rows = readCsv<TimelineRow>('src/data/timeline.csv');
  const entries: TimelineInputEntry[] = [];

  for (const row of rows) {
    const year = Number.parseInt(row.年, 10);
    const month = Number.parseInt(row.月, 10);
    if (Number.isNaN(year) || Number.isNaN(month)) continue;

    entries.push({
      year,
      month,
      entry: {
        day: (row.日 || '').trim(),
        content: (row.内容 || '').trim(),
      },
    });
  }

  return buildTimelineYearGroups(entries);
}

export function loadLifeVideos(): LifeVideoYearGroup[] {
  const rows = readCsv<LifeVideoRow>('src/data/lifevideo.csv');
  const parsedRows: { year: number; item: LifeVideoItem }[] = [];

  for (const row of rows) {
    const year = Number.parseInt(row.年, 10);
    if (Number.isNaN(year)) continue;

    const urls = [row.動画URL1, row.動画URL2]
      .map((u) => (u || '').trim())
      .filter(Boolean);

    parsedRows.push({
      year,
      item: {
        title: (row.タイトル || '').trim(),
        description: (row.説明 || '').trim(),
        category: (row.カテゴリ || '').trim(),
        urls,
      },
    });
  }

  return groupByYear(parsedRows, (r) => r.year).map(({ year, items }) => ({
    year,
    items: items.map((r) => r.item),
  }));
}
