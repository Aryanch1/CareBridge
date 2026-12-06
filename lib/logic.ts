import type { CareNote, CareTask, SummaryOutcome } from './types';
import { CARE_FOR, FAMILY_NAME } from './types';
/**
 * CareBridge on-device demo summary engine. Mirrors the Python backend
 * rules in api/summary.py so the app works fully offline and demo output
 * is honest, labelled DEMO, and never invents medical facts.
 */
export function todayProgress(tasks: CareTask[]): { done: number; total: number; pct: number } {
  const total = tasks.length;
  const done = tasks.filter((t) => t.done).length;
  return { done, total, pct: total === 0 ? 0 : Math.round((done / total) * 100) };
}
export function nextTask(tasks: CareTask[]): CareTask | null {
  return tasks.find((t) => !t.done) ?? null;
}
export function buildSummary(tasks: CareTask[], notes: CareNote[]): string {
  const { done, total } = todayProgress(tasks);
  const open = tasks.filter((t) => !t.done);
  const lines: string[] = [];
  lines.push(`Here is today for ${FAMILY_NAME}, caring for ${CARE_FOR}.`);
  if (total === 0) {
    lines.push('No care tasks are on today’s list yet. Add the first task so the whole family can see what needs doing.');
  } else {
    lines.push(`${done} of ${total} care tasks are done so far today.`);
    const doneTitles = tasks.filter((t) => t.done).map((t) => t.title.toLowerCase());
    if (doneTitles.length > 0) lines.push(`Already taken care of: ${doneTitles.join('; ')}.`);
    if (open.length > 0) {
      lines.push(`Still to come: ${open.map((t) => `${t.title.toLowerCase()} at ${t.time} (${t.owner})`).join('; ')}.`);
    } else {
      lines.push('Everything on today’s list is done. Thank you to everyone who helped.');
    }
  }
  if (notes.length > 0) {
    lines.push(`The family left ${notes.length} note${notes.length === 1 ? '' : 's'} today. The latest note, from ${notes[notes.length - 1].author}, says: ${notes[notes.length - 1].text}`);
  } else {
    lines.push('No care notes were left today yet.');
  }
  lines.push('This summary only pulls together what the family recorded. It is not medical advice.');
  return lines.join(' ');
}
export function demoSummary(tasks: CareTask[], notes: CareNote[]): SummaryOutcome {
  return { summary: buildSummary(tasks, notes), source: 'demo' };
}
