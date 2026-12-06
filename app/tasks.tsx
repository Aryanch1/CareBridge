import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { DemoBadge, Field, GlassCard, HubHeader, PrimaryButton, StatusBadge } from '@/components/ui';
import { useApp } from '@/lib/store';
import { palette, type, useResponsive } from '@/lib/theme';

export default function TasksScreen() {
  const { tasks, toggleTask, addTask, progress } = useApp();
  const { pad, contentMaxWidth } = useResponsive();
  const [title, setTitle] = useState(''); const [detail, setDetail] = useState('');
  const [time, setTime] = useState(''); const [owner, setOwner] = useState('');
  const [added, setAdded] = useState<string | null>(null);
  const submit = () => {
    if (!title.trim()) return;
    const t = addTask(title, detail, time, owner);
    setAdded(`Added: ${t.title}. It is on today’s list below.`); setTitle(''); setDetail(''); setTime(''); setOwner('');
  };
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={[styles.content, { paddingHorizontal: pad, maxWidth: contentMaxWidth }]} showsVerticalScrollIndicator={false}>
        <HubHeader title="Tasks" current="/tasks" />
        <Text style={styles.intro}>Today’s shared care list for the whole family. Tap a circle to mark a task done. {progress.done} of {progress.total} done.</Text>
        {tasks.length === 0 ? (
          <GlassCard><Text style={type.subtitle}>No tasks today yet</Text><Text style={styles.body}>Add the first care task with the form below so everyone can see what needs doing.</Text></GlassCard>
        ) : tasks.map((t) => (
          <View key={t.id} style={styles.cardWrap}>
            <GlassCard>
              <View style={styles.row}>
                <Pressable onPress={() => { void Haptics.selectionAsync(); toggleTask(t.id); }} accessibilityRole="button" accessibilityLabel={t.done ? 'Mark not done' : 'Mark done'} style={[styles.check, t.done ? styles.checkDone : styles.checkOpen]}>
                  <Text style={styles.checkText}>{t.done ? '✓' : ''}</Text>
                </Pressable>
                <View style={{ flex: 1 }}>
                  <View style={styles.rowBetween}><Text style={[type.subtitle, t.done ? styles.doneText : null]}>{t.title}</Text>{t.isDemo ? <DemoBadge /> : null}</View>
                  {t.detail ? <Text style={styles.body}>{t.detail}</Text> : null}
                  <View style={styles.rowBetween}><Text style={styles.metaStrong}>{t.time} · {t.owner}</Text><StatusBadge status={t.done ? 'done' : 'open'} /></View>
                </View>
              </View>
            </GlassCard>
          </View>
        ))}
        <View style={{ height: 8 }} />
        <GlassCard>
          <Text style={type.subtitle}>Add a care task</Text>
          <Text style={styles.body}>New tasks start fresh on this form every visit. The task joins today’s list right away.</Text>
          <View style={{ height: 10 }} />
          <Field label="Task" placeholder="Evening medicine given" value={title} onChangeText={setTitle} autoCapitalize="sentences" />
          <Field label="Detail" placeholder="What exactly needs doing" value={detail} onChangeText={setDetail} autoCapitalize="sentences" />
          <Field label="Time" placeholder="18:00" value={time} onChangeText={setTime} />
          <Field label="Who is doing it" placeholder="Priya" value={owner} onChangeText={setOwner} autoCapitalize="words" />
          <PrimaryButton label="Add task" onPress={submit} disabled={!title.trim()} />
          {added ? <Text style={styles.added}>{added}</Text> : null}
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
  cardWrap: { marginBottom: 12 },
  row: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
  check: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', marginTop: 2 },
  checkOpen: { borderWidth: 2, borderColor: palette.plum, backgroundColor: palette.surface },
  checkDone: { backgroundColor: palette.plum },
  checkText: { color: '#FFFFFF', fontSize: 20, fontWeight: '800' },
  doneText: { textDecorationLine: 'line-through', color: palette.inkLight },
  metaStrong: { ...type.bodyStrong, color: palette.plum },
  added: { ...type.bodyStrong, color: palette.ok, marginTop: 12 },
});
