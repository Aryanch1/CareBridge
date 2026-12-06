import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { CareCircle, DemoBadge, GlassCard } from '@/components/ui';
import { nextTask } from '@/lib/logic';
import { useApp } from '@/lib/store';
import { palette, shadows, type, useResponsive } from '@/lib/theme';
import { CARE_FOR, FAMILY_NAME } from '@/lib/types';
import type { CareTask } from '@/lib/types';

function HubTile({ label, hint, route, accent }: { label: string; hint: string; route: string; accent: string }) {
  const router = useRouter();
  const scale = useSharedValue(1);
  const animated = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  return (
    <Animated.View style={[animated, styles.tileWrap]}>
      <Pressable onPress={() => { void Haptics.selectionAsync(); router.push(route as never); }}
        onPressIn={() => { scale.value = withSpring(0.95, { damping: 12, stiffness: 300 }); }}
        onPressOut={() => { scale.value = withSpring(1, { damping: 10, stiffness: 260 }); }}
        accessibilityRole="button" style={[styles.tile, shadows.card]}>
        <View style={[styles.tileDot, { backgroundColor: accent }]} />
        <Text style={styles.tileLabel}>{label}</Text>
        <Text style={styles.tileHint}>{hint}</Text>
      </Pressable>
    </Animated.View>
  );
}

function StackCard({ task, offset, scaleF }: { task: CareTask | null; offset: number; scaleF: number }) {
  return (
    <View style={[styles.stackCard, { top: offset, transform: [{ scale: scaleF }] }]}>
      <GlassCard>
        {task ? (<>
          <View style={styles.rowBetween}><Text style={styles.kicker}>NEXT TASK TODAY</Text>{task.isDemo ? <DemoBadge /> : null}</View>
          <Text style={type.subtitle}>{task.title}</Text>
          <Text style={styles.meta}>{task.detail}</Text>
          <Text style={styles.metaStrong}>{task.time} · {task.owner}</Text>
        </>) : (<>
          <Text style={styles.kicker}>TODAY</Text>
          <Text style={type.subtitle}>All care tasks are done</Text>
          <Text style={styles.meta}>Thank you to everyone who helped today. Add a new task any time from the Tasks tile.</Text>
        </>)}
      </GlassCard>
    </View>
  );
}

export default function HomeScreen() {
  const { tasks, notes, members, progress, user, guest } = useApp();
  const router = useRouter(); const r = useResponsive();
  const [refreshing, setRefreshing] = useState(false);
  const upcoming = nextTask(tasks);
  const onRefresh = () => { setRefreshing(true); setTimeout(() => setRefreshing(false), 900); };
  const name = user?.name ? user.name.split(' ')[0] : guest ? 'Family' : 'Family';
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={[styles.content, { paddingHorizontal: r.pad, maxWidth: r.contentMaxWidth }]}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={palette.plum} />} showsVerticalScrollIndicator={false}>
        <View style={styles.topRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.kicker}>CAREBRIDGE · {FAMILY_NAME.toUpperCase()}</Text>
            <Text style={[r.display, styles.headline]}>Hello, {name}.</Text>
            <Text style={styles.intro}>Caring for {CARE_FOR}, together. Here is today at a glance.</Text>
          </View>
          <Pressable onPress={onRefresh} accessibilityRole="button" accessibilityLabel="Refresh today" style={styles.refreshBtn}>
            <CareCircle active={refreshing} />
          </Pressable>
        </View>

        <View style={styles.stackWrap}>
          <View style={[styles.fanCard, styles.fanBack2]} /><View style={[styles.fanCard, styles.fanBack1]} />
          <StackCard task={upcoming} offset={0} scaleF={1} />
        </View>

        <View style={styles.progressRow}>
          <View>
            <Text style={styles.bigNum}>{progress.done}<Text style={styles.bigOf}> of {progress.total}</Text></Text>
            <Text style={styles.meta}>care tasks done today</Text>
          </View>
          <View style={styles.progressSide}>
            <Text style={styles.sideNum}>{notes.length}</Text><Text style={styles.meta}>notes today</Text>
            <Text style={[styles.sideNum, { marginTop: 8 }]}>{members.length}</Text><Text style={styles.meta}>family members</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Your care hub</Text>
        <View style={styles.grid}>
          <HubTile label="Tasks" hint="Today's shared care list" route="/tasks" accent={palette.plum} />
          <HubTile label="Notes" hint="Care notes log" route="/notes" accent={palette.peach} />
          <HubTile label="Family" hint="Members and roles" route="/family" accent={palette.plumDeep} />
          <HubTile label="Summary" hint="Calm summary for everyone" route="/summary" accent={palette.peachDeep} />
        </View>
        <View style={styles.linkRow}>
          <Pressable onPress={() => router.push('/settings')} accessibilityRole="button" style={styles.linkBtn}><Text style={styles.linkText}>Settings</Text></Pressable>
          <Pressable onPress={() => router.push('/help')} accessibilityRole="button" style={styles.linkBtn}><Text style={styles.linkText}>Help</Text></Pressable>
        </View>
        <Text style={styles.foot}>Demo family data is labelled DEMO and can be cleared in Settings. CareBridge is not medical advice.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: palette.ground },
  content: { paddingTop: 24, paddingBottom: 32, alignSelf: 'center', width: '100%' },
  topRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  kicker: { ...type.label, color: palette.plum, textTransform: 'uppercase' },
  headline: { color: palette.ink, marginTop: 6 },
  intro: { ...type.body, color: palette.body, marginTop: 8 },
  refreshBtn: { minWidth: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  stackWrap: { height: 196, marginTop: 20 },
  fanCard: { position: 'absolute', left: 10, right: 10, height: 170, borderRadius: 26, backgroundColor: palette.plumSoft },
  fanBack1: { top: 14, transform: [{ rotate: '-1.6deg' }], opacity: 0.75 },
  fanBack2: { top: 24, transform: [{ rotate: '1.8deg' }], backgroundColor: palette.peachSoft, opacity: 0.8 },
  stackCard: { position: 'absolute', left: 0, right: 0 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  meta: { ...type.body, color: palette.body, marginTop: 6 },
  metaStrong: { ...type.bodyStrong, color: palette.plum, marginTop: 8 },
  progressRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginTop: 18, backgroundColor: palette.surface, borderRadius: 26, padding: 20, ...shadows.card },
  bigNum: { fontFamily: 'Montserrat_800ExtraBold', fontSize: 52, color: palette.plum },
  bigOf: { fontSize: 24, color: palette.inkLight },
  progressSide: { alignItems: 'flex-end' },
  sideNum: { fontFamily: 'Montserrat_800ExtraBold', fontSize: 22, color: palette.peachDeep },
  sectionTitle: { fontFamily: 'Montserrat_700Bold', fontSize: 20, color: palette.ink, marginTop: 24, marginBottom: 12 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  tileWrap: { width: '48%', flexGrow: 1 },
  tile: { backgroundColor: palette.surface, borderRadius: 26, padding: 18, minHeight: 118 },
  tileDot: { width: 14, height: 14, borderRadius: 7, marginBottom: 12 },
  tileLabel: { fontFamily: 'Montserrat_700Bold', fontSize: 19, color: palette.ink },
  tileHint: { ...type.body, color: palette.body, marginTop: 4 },
  linkRow: { flexDirection: 'row', gap: 12, marginTop: 18 },
  linkBtn: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 8 },
  linkText: { ...type.bodyStrong, color: palette.plum },
  foot: { ...type.caption, color: palette.inkLight, marginTop: 10 },
});
