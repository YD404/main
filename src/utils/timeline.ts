import { loadTimeline as loadTimelineFromCsv, type TimelineYearGroup } from './csv';
import { fetchTimelineFromMicroCMS, hasMicroCMSConfig } from './microcms';

export type { TimelineYearGroup };

export async function loadTimeline(): Promise<TimelineYearGroup[]> {
  if (hasMicroCMSConfig()) {
    console.info('[timeline] microCMS から年表データを取得します');
    return await fetchTimelineFromMicroCMS();
  }
  console.info('[timeline] 環境変数未設定のため src/data/timeline.csv を使用します');
  return loadTimelineFromCsv();
}
