import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BouncingDots, DemoBadge, GlassCard, HubHeader, LiveBadge, PrimaryButton } from '@/components/ui';
import { fetchSummary } from '@/lib/ai';
import { useApp } from '@/lib/store';
import { palette, type, useResponsive } from '@/lib/theme';
import { DISCLAIMER } from '@/lib/types';
import type { SummaryOutcome } from '@/lib/types';

export default function SummaryScreen() {
  const { tasks, notes, recordHistory } = useApp();
  const { pad, contentMaxWidth } = useResponsive();
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<SummaryOutcome | null>(null);
  const generate = async () => {
    setBusy(true);
    try {
      const out = await fetchSummary(tasks, notes);
      setResult(out); recordHistory('Generated the daily care summary', null);
    } finally { setBusy(false); }
  };
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={[styles.content, { paddingHorizontal: pad, maxWidth: contentMaxWidth }]} showsVerticalScrollIndicator={false}>
        <HubHeader title="Summary" current="/summary" />
        <Text style={styles.intro}>One calm summary of today, written from the tasks and notes your family recorded, so everyone stays in the loop.</Text>
        <GlassCard>
          <Text style={type.subtitle}>Today’s summary</Text>
          {busy ? <BouncingDots /> : result ? (<>
            <View style={{ marginTop: 10 }}>{result.source === 'live' ? <LiveBadge /> : <DemoBadge />}</View>
            <Text style={styles.summaryText}>{result.summary}</Text>
          </>) : (
            <Text style={styles.body}>Tap the button and CareBridge will pull today’s tasks and notes together into plain language.</Text>
          )}
          <View style={{ height: 12 }} />
          <PrimaryButton label={result ? 'Write it again' : 'Write today\u2019s summary'} onPress={() => { void generate(); }} disabled={busy} />
        </GlassCard>
        <View style={{ height: 12 }} />
        <GlassCard>
          <Text style={type.subtitle}>Please remember</Text>
          <Text style={styles.body}>{DISCLAIMER}</Text>
        </GlassCard>
      </ScrollView>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: palette.ground },
  content: { paddingTop: 20, paddingBottom: 32, alignSelf: 'center', width: '100%' },
  intro: { ...type.body, color: palette.body, marginBottom: 14 },
  body: { ...type.body, color: palette.body, marginTop: 6 },
  summaryText: { fontSize: 16, lineHeight: 25, color: palette.ink, marginTop: 12 },
});
