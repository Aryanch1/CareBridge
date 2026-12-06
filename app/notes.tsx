import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DemoBadge, Field, GlassCard, HubHeader, PrimaryButton } from '@/components/ui';
import { useApp } from '@/lib/store';
import { palette, type, useResponsive } from '@/lib/theme';

export default function NotesScreen() {
  const { notes, addNote, user } = useApp();
  const { pad, contentMaxWidth } = useResponsive();
  const [text, setText] = useState(''); const [added, setAdded] = useState(false);
  const submit = () => {
    if (!text.trim()) return;
    addNote(user?.name ?? 'Family', text); setText(''); setAdded(true);
  };
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={[styles.content, { paddingHorizontal: pad, maxWidth: contentMaxWidth }]} showsVerticalScrollIndicator={false}>
        <HubHeader title="Notes" current="/notes" />
        <Text style={styles.intro}>A simple log the whole family can read: how today went, what changed, and what to watch for.</Text>
        {notes.length === 0 ? (
          <GlassCard><Text style={type.subtitle}>No notes yet</Text><Text style={styles.body}>Leave the first care note with the form below.</Text></GlassCard>
        ) : notes.map((n) => (
          <View key={n.id} style={styles.cardWrap}>
            <GlassCard>
              <View style={styles.rowBetween}><Text style={styles.author}>{n.author}</Text>{n.isDemo ? <DemoBadge /> : null}</View>
              <Text style={styles.body}>{n.text}</Text>
              <Text style={styles.when}>{n.atLabel}</Text>
            </GlassCard>
          </View>
        ))}
        <View style={{ height: 8 }} />
        <GlassCard>
          <Text style={type.subtitle}>Add a care note</Text>
          <View style={{ height: 10 }} />
          <Field label="Your note" placeholder="Mom ate well and enjoyed the garden today" value={text} onChangeText={setText} autoCapitalize="sentences" multiline />
          <PrimaryButton label="Add note" onPress={submit} disabled={!text.trim()} />
          {added ? <Text style={styles.added}>Note added. It is at the end of the log above.</Text> : null}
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
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  author: { ...type.bodyStrong, color: palette.plum },
  when: { ...type.caption, color: palette.inkLight, marginTop: 8 },
  added: { ...type.bodyStrong, color: palette.ok, marginTop: 12 },
});
