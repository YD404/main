#!/usr/bin/env node
/**
 * 既存の src/data/timeline.csv を microCMS の CSV インポート形式に変換します。
 * 使い方: node scripts/export_microcms_csv.mjs [出力先パス]
 * 既定の出力先: dist/microcms-timeline-import.csv
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Papa from 'papaparse';

const projectDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const inputPath = path.join(projectDir, 'src/data/timeline.csv');
const outputPath = process.argv[2]
  ? path.resolve(process.cwd(), process.argv[2])
  : path.join(projectDir, 'dist/microcms-timeline-import.csv');

const raw = fs.readFileSync(inputPath, 'utf-8');
const parsed = Papa.parse(raw, { header: true, skipEmptyLines: true });

const records = [];
let seq = 1;
for (const row of parsed.data) {
  const year = Number.parseInt(row['年'], 10);
  const month = Number.parseInt(row['月'], 10);
  if (Number.isNaN(year) || Number.isNaN(month)) continue;

  const rawDay = (row['日'] || '').trim();
  const dayMatch = rawDay.match(/\d+/);
  const day = dayMatch ? Number.parseInt(dayMatch[0], 10) : '';

  const contentText = (row['内容'] || '').trim();
  if (!contentText) continue;

  // microCMS のリッチエディタ向けに <p> で包む
  const content = /^<p[\s>]/i.test(contentText) ? contentText : `<p>${contentText}</p>`;

  const id = `tl-${String(seq++).padStart(3, '0')}`;
  records.push({ id, year, month, day, content });
}

const csv = Papa.unparse(records, {
  columns: ['id', 'year', 'month', 'day', 'content'],
});

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, csv + '\n', 'utf-8');
console.log(`Exported ${records.length} rows to ${outputPath}`);
