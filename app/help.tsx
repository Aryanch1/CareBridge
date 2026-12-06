import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GhostButton, GlassCard, HubHeader } from '@/components/ui';
import { palette, type, useResponsive } from '@/lib/theme';
import { DEMO_NOTE, DISCLAIMER } from '@/lib/types';
const QA: { q: string; a: string }[] = [
  { q: 'How does CareBridge work?', a: 'Your family shares one care circle. Anyone can add care tasks for today, check them off as they are done, and leave care notes. The Summary screen pulls the day together into calm plain language for everyone.' },
  { q: 'Is CareBridge medical advice?', a: DISCLAIMER },
  { q: 'What does DEMO mean?', a: DEMO_NOTE + ' Summaries are labelled DEMO when they come from the on-device demo helper, and LIVE AI when the hosted service answers.' },
  { q: 'Who can see our care information?', a: 'Tasks and notes stay on your device in this build. When accounts are set up, your data lives under your own account only, and nobody else can read it.' },
  { q: 'Do my selections carry over?', a: 'No. Add task and add note forms start fresh every visit, while your history of tasks and notes is saved and shown in Settings. You can clear history in Settings at any time.' },
  { q: 'What if something urgent happens?', a: 'CareBridge is a coordination helper, not an emergency service. For urgent help, contact your local emergency number or the person\u2019s doctor right away.' },
];
export default function HelpScreen() {
  const router = useRouter(); const { pad, contentMaxWidth } = useResponsive();
  return (<SafeAreaView style={styles.safe} edges={['top']}><ScrollView contentContainerStyle={[styles.content, { paddingHorizontal: pad, maxWidth: contentMaxWidth }]}><HubHeader title="Help" current="/settings" /><Text style={styles.body}>{DISCLAIMER}</Text><View style={{ height: 12 }} />{QA.map((item) => (<View key={item.q} style={{ marginBottom: 12 }}><GlassCard><Text style={type.subtitle}>{item.q}</Text><Text style={styles.body}>{item.a}</Text></GlassCard></View>))}<GhostButton label="Back to Settings" onPress={() => router.replace('/settings')} /></ScrollView></SafeAreaView>);
}
const styles = StyleSheet.create({ safe: { flex: 1, backgroundColor: palette.ground }, content: { paddingTop: 20, paddingBottom: 32, alignSelf: 'center', width: '100%' }, body: { ...type.body, color: palette.body, marginTop: 6 } });
