import type { CareNote, CareTask, FamilyMember } from './types';
/** Seeded demo family data, clearly labelled DEMO in the app and clearable in Settings. */
export function seedTasks(): CareTask[] {
  return [
    { id: 'demo-t1', title: 'Morning medicine given', detail: 'Blood pressure tablet with a glass of water, after breakfast.', time: '08:00', owner: 'Priya', done: true, isDemo: true },
    { id: 'demo-t2', title: 'Breakfast and tea', detail: 'Soft breakfast, low salt. Meera likes tea after, not with, the meal.', time: '08:30', owner: 'Arjun', done: true, isDemo: true },
    { id: 'demo-t3', title: 'Short walk in the garden', detail: 'Ten gentle minutes with support. Rest if she feels dizzy.', time: '10:30', owner: 'Priya', done: false, isDemo: true },
    { id: 'demo-t4', title: 'Doctor appointment call', detail: 'Call the clinic to confirm Thursday’s check up and ask about the new prescription.', time: '12:00', owner: 'Rohan', done: false, isDemo: true },
    { id: 'demo-t5', title: 'Evening visit and dinner', detail: 'Family visit, light dinner together, evening medicine after the meal.', time: '18:00', owner: 'Everyone', done: false, isDemo: true },
  ];
}
export function seedNotes(): CareNote[] {
  return [
    { id: 'demo-n1', author: 'Priya', text: 'Mom slept well and woke up cheerful. She ate most of her breakfast today.', atLabel: 'Today, 09:10', isDemo: true },
    { id: 'demo-n2', author: 'Arjun', text: 'The pharmacy said the refill will be ready tomorrow morning. I will collect it on my way home.', atLabel: 'Today, 09:40', isDemo: true },
    { id: 'demo-n3', author: 'Rohan', text: 'Mom asked about the garden roses. A short walk after ten would make her happy if she feels steady.', atLabel: 'Today, 10:05', isDemo: true },
  ];
}
export function seedMembers(): FamilyMember[] {
  return [
    { id: 'demo-m1', name: 'Priya Sharma', role: 'Coordinator', relation: 'Daughter', initials: 'PS', isDemo: true },
    { id: 'demo-m2', name: 'Arjun Sharma', role: 'Medicine helper', relation: 'Son', initials: 'AS', isDemo: true },
    { id: 'demo-m3', name: 'Rohan Sharma', role: 'Visitor', relation: 'Grandson', initials: 'RS', isDemo: true },
    { id: 'demo-m4', name: 'Dr. Kavita Rao', role: 'Doctor contact', relation: 'Family doctor', initials: 'KR', isDemo: true },
  ];
}
