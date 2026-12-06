/** CareBridge types: care tasks, notes, family members, history. */
export interface CareTask {
  id: string; title: string; detail: string; time: string; owner: string;
  done: boolean; isDemo: boolean;
}
export interface CareNote {
  id: string; author: string; text: string; atLabel: string; isDemo: boolean;
}
export interface FamilyMember {
  id: string; name: string; role: string; relation: string; initials: string; isDemo: boolean;
}
export interface HistoryEntry { id: string; at: number; title: string; refId: string | null; }
export interface UserProfile { uid: string; name: string | null; email: string | null; photo: string | null; provider: string | null; }
export interface SummaryOutcome { summary: string; source: 'live' | 'demo'; }
export const CARE_FOR = 'Meera (Mom)';
export const FAMILY_NAME = 'The Sharma Family';
export const DISCLAIMER = 'CareBridge is not medical advice. Always confirm care decisions, medicines and doses with the person’s doctor or pharmacist.';
export const DEMO_NOTE = 'Demo family data is shown so you can see how CareBridge works. It is labelled DEMO and can be cleared in Settings.';
