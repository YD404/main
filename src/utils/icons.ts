import fs from 'node:fs';
import path from 'node:path';
import simpleIcons from '@iconify-json/simple-icons/icons.json';

export interface ResolvedSvgIcon {
  viewBox: string;
  body: string;
}

const simpleIconMap = simpleIcons.icons as Record<string, { body: string; width?: number; height?: number }>;

export function resolveBrandIcon(name: string | null): ResolvedSvgIcon | null {
  if (!name) return null;

  if (name.startsWith('simple-icons:')) {
    const key = name.slice('simple-icons:'.length);
    const data = simpleIconMap[key];
    if (!data) return null;
    const w = data.width ?? 24;
    const h = data.height ?? 24;
    return { viewBox: `0 0 ${w} ${h}`, body: data.body };
  }

  if (name === 'booth') {
    const svgPath = path.resolve(process.cwd(), 'src/icons/booth.svg');
    if (!fs.existsSync(svgPath)) return null;
    const raw = fs.readFileSync(svgPath, 'utf-8');
    const viewBoxMatch = raw.match(/viewBox="([^"]+)"/);
    const innerMatch = raw.match(/<svg[^>]*>([\s\S]*?)<\/svg>/);
    if (!innerMatch) return null;
    return {
      viewBox: viewBoxMatch ? viewBoxMatch[1] : '0 0 1024 1024',
      body: innerMatch[1].trim(),
    };
  }

  return null;
}
