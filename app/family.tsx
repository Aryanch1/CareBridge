import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DemoBadge, GlassCard, HubHeader } from '@/components/ui';
import { useApp } from '@/lib/store';
import { palette, type, useResponsive } from '@/lib/theme';
import { CARE_FOR, FAMILY_NAME } from '@/lib/types';

export default function FamilyScreen() {
  const { members } = useApp();
  const { pad, contentMaxWidth } = useResponsive();
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={[styles.content, { paddingHorizontal: pad, maxWidth: contentMaxWidth }]} showsVerticalScrollIndicator={false}>
        <HubHeader title="Family" current="/family" />
        <Text style={styles.intro}>{FAMILY_NAME}, caring for {CARE_FOR}. Everyone can see the same tasks, notes and summary.</Text>
        <View style={styles.grid}>
          {members.map((m) => (
            <View key={m.id} style={styles.tileWrap}>
              <GlassCard>
                <View style={styles.avatar}><Text style={styles.avatarText}>{m.initials}</Text></View>
                <Text style={type.subtitle}>{m.name}</Text>
                <Text style={styles.body}>{m.relation}</Text>
                <View style={styles.rolePill}><Text style={styles.roleText}>{m.role}</Text></View>
                {m.isDemo ? <View style={{ marginTop: 10 }}><DemoBadge /></View> : null}
              </GlassCard>
            </View>
          ))}
        </View>
        <View style={{ height: 8 }} />
        <GlassCard>
          <Text style={type.subtitle}>Invite family (demo)</Text>
          <Text style={styles.body}>In the full version, the coordinator invites family members by phone or email and each person joins this care circle with their own account. Invites are a demo note in this build: no messages are sent.</Text>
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
  grid: { gap: 12 },
  tileWrap: { marginBottom: 2 },
  avatar: { width: 52, height: 52, borderRadius: 26, backgroundColor: palette.plum, alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  avatarText: { color: '#FFFFFF', fontWeight: '800', fontSize: 17 },
  rolePill: { alignSelf: 'flex-start', backgroundColor: palette.peachSoft, borderRadius: 999, paddingVertical: 5, paddingHorizontal: 12, marginTop: 10 },
  roleText: { color: palette.peachDeep, fontSize: 12, fontWeight: '800' },
});
