import { BlurView } from 'expo-blur';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputProps,
  type ViewStyle,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { CareCircleMark } from '@/lib/icons';
import { palette, radii, shadows, type } from '@/lib/theme';

/** Two-layer frosted glass: outer view carries background + shadow, inner overflow:hidden view clips the BlurView. A bare BlurView paints a hard white plate on Android. */
export function GlassCard({
  children,
  style,
  tint = 'light',
}: {
  children: React.ReactNode;
  style?: ViewStyle;
  tint?: 'light' | 'dark';
}) {
  return (
    <View style={[styles.glassOuter, style]}>
      <View style={styles.glassClip}>
        <BlurView
          intensity={tint === 'dark' ? 40 : 18}
          tint={tint}
          style={StyleSheet.absoluteFill}
        />
        <View style={styles.glassInner}>{children}</View>
      </View>
    </View>
  );
}

export function PrimaryButton({
  label,
  onPress,
  disabled,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
}) {
  const scale = useSharedValue(1);
  const animated = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  return (
    <Animated.View style={[animated, { opacity: disabled ? 0.55 : 1 }]}>
      <Pressable
        onPress={() => {
          void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          onPress();
        }}
        onPressIn={() => {
          scale.value = withSpring(0.95, { damping: 12, stiffness: 300 });
        }}
        onPressOut={() => {
          scale.value = withSpring(1, { damping: 10, stiffness: 260 });
        }}
        disabled={disabled}
        accessibilityRole="button"
      >
        <LinearGradient
          colors={[palette.plum, palette.plumDeep]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.primaryButton, shadows.glow]}
        >
          <Text style={styles.primaryButtonText}>{label}</Text>
        </LinearGradient>
      </Pressable>
    </Animated.View>
  );
}

export function GhostButton({
  label,
  onPress,
}: {
  label: string;
  onPress: () => void;
}) {
  const scale = useSharedValue(1);
  const animated = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  return (
    <Animated.View style={animated}>
      <Pressable
        onPress={onPress}
        onPressIn={() => {
          scale.value = withSpring(0.95, { damping: 12, stiffness: 300 });
        }}
        onPressOut={() => {
          scale.value = withSpring(1, { damping: 10, stiffness: 260 });
        }}
        accessibilityRole="button"
        style={styles.ghostButton}
      >
        <Text style={styles.ghostButtonText}>{label}</Text>
      </Pressable>
    </Animated.View>
  );
}

export function Chip({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  const scale = useSharedValue(1);
  const animated = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  return (
    <Animated.View style={animated}>
      <Pressable
        onPress={() => {
          scale.value = withSpring(1.12, { damping: 8, stiffness: 400 }, () => {
            scale.value = withSpring(1, { damping: 10, stiffness: 300 });
          });
          onPress();
        }}
        accessibilityRole="button"
        style={[styles.chip, selected ? styles.chipSelected : styles.chipPlain]}
      >
        <Text style={[styles.chipText, selected ? styles.chipTextSelected : styles.chipTextPlain]}>
          {label}
        </Text>
      </Pressable>
    </Animated.View>
  );
}

export function Field({
  label,
  ...props
}: { label: string } & TextInputProps) {
  return (
    <View style={styles.fieldWrap}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        style={styles.field}
        placeholderTextColor={palette.muted}
        autoCapitalize="none"
        {...props}
      />
    </View>
  );
}

/** Bouncing-dots loading state — never a frozen button or a stock spinner. */
export function BouncingDots({ color = palette.plum }: { color?: string }) {
  const d1 = useSharedValue(0);
  const d2 = useSharedValue(0);
  const d3 = useSharedValue(0);
  useEffect(() => {
    d1.value = withRepeat(withTiming(-6, { duration: 320 }), -1, true);
    d2.value = withRepeat(withTiming(-6, { duration: 320 }), -1, true);
    d3.value = withRepeat(withTiming(-6, { duration: 320 }), -1, true);
  }, [d1, d2, d3]);
  const s1 = useAnimatedStyle(() => ({ transform: [{ translateY: d1.value }] }));
  const s2 = useAnimatedStyle(() => ({ transform: [{ translateY: d2.value }] }));
  const s3 = useAnimatedStyle(() => ({ transform: [{ translateY: d3.value }] }));
  return (
    <View style={styles.dotsRow}>
      <Animated.View style={[styles.dot, { backgroundColor: color }, s1]} />
      <Animated.View style={[styles.dot, { backgroundColor: color }, s2]} />
      <Animated.View style={[styles.dot, { backgroundColor: color }, s3]} />
    </View>
  );
}

export function DemoBadge() {
  return (
    <View style={styles.demoBadge}>
      <Text style={styles.demoBadgeText}>DEMO</Text>
    </View>
  );
}

export function LiveBadge() {
  return (
    <View style={styles.liveBadge}>
      <Text style={styles.liveBadgeText}>LIVE AI</Text>
    </View>
  );
}

export function StatusBadge({ status }: { status: 'done' | 'open' }) {
  const label = status === 'done' ? 'DONE' : 'TO DO';
  return (
    <View style={status === 'done' ? styles.foundBadge : styles.lostBadge}>
      <Text style={status === 'done' ? styles.foundBadgeText : styles.lostBadgeText}>{label}</Text>
    </View>
  );
}

/** The care circle refresh motif: the ring arc closes while `active`; while pulling, `progress` (0 to 1) sets how closed the ring is. On web the header refresh button replays it. No stock spinner anywhere. */
export function CareCircle({ active, progress = 0 }: { active: boolean; progress?: number }) {
  const fill = useSharedValue(0.2);
  useEffect(() => {
    if (active) { fill.value = withRepeat(withTiming(1, { duration: 700 }), -1, true); }
    else { fill.value = withTiming(0.2 + progress * 0.8, { duration: 200 }); }
  }, [active, progress, fill]);
  const style = useAnimatedStyle(() => ({ opacity: active || progress > 0 ? 1 : 0.85 }));
  return (<Animated.View style={style}><CareCircleMark size={34} fill={active ? 0.9 : 0.2 + progress * 0.65} /></Animated.View>);
}

/** Hub navigation: NO bottom tab bar. Inner screens use a top header with back + a horizontal hub chip row. */
const HUB = [
  { route: '/', label: 'Home' },
  { route: '/tasks', label: 'Tasks' },
  { route: '/notes', label: 'Notes' },
  { route: '/family', label: 'Family' },
  { route: '/summary', label: 'Summary' },
  { route: '/settings', label: 'Settings' },
] as const;
export function HubChips({ current }: { current: string }) {
  const router = useRouter();
  return (
    <View style={styles.hubRow}>
      {HUB.map((h) => (
        <Chip key={h.route} label={h.label} selected={current === h.route} onPress={() => { if (current !== h.route) router.replace(h.route as never); }} />
      ))}
    </View>
  );
}
export function HubHeader({ title, current }: { title: string; current: string }) {
  const router = useRouter();
  return (
    <View>
      <View style={styles.hubHeaderRow}>
        <Pressable onPress={() => router.replace('/')} accessibilityRole="button" accessibilityLabel="Back to hub" style={styles.backBtn}>
          <Text style={styles.backText}>{'\u2190'} Hub</Text>
        </Pressable>
        <Text style={styles.hubTitle}>{title}</Text>
        <View style={{ width: 64 }} />
      </View>
      <HubChips current={current} />
    </View>
  );
}

const styles = StyleSheet.create({
  glassOuter: {
    borderRadius: radii.card,
    ...shadows.card,
  },
  glassClip: {
    borderRadius: radii.card,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.7)',
  },
  glassInner: {
    padding: 18,
  },
  primaryButton: {
    borderRadius: radii.pill,
    paddingVertical: 15,
    paddingHorizontal: 26,
    alignItems: 'center',
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  ghostButton: {
    borderRadius: radii.pill,
    paddingVertical: 13,
    paddingHorizontal: 22,
    alignItems: 'center',
    backgroundColor: palette.surface,
    borderWidth: 1,
    borderColor: palette.line,
  },
  ghostButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: palette.ink,
  },
  chip: {
    borderRadius: radii.pill,
    paddingVertical: 9,
    paddingHorizontal: 16,
    marginRight: 8,
    marginBottom: 8,
  },
  chipPlain: {
    backgroundColor: palette.surface,
    borderWidth: 1,
    borderColor: palette.line,
  },
  chipSelected: {
    backgroundColor: palette.plum,
    borderWidth: 1,
    borderColor: palette.plum,
  },
  chipText: {
    fontSize: 14,
    fontWeight: '700',
  },
  chipTextPlain: { color: palette.ink },
  chipTextSelected: { color: '#FFFFFF' },
  fieldWrap: {
    marginBottom: 14,
  },
  fieldLabel: {
    ...type.label,
    color: palette.inkLight,
    marginBottom: 6,
    textTransform: 'uppercase',
  },
  field: {
    backgroundColor: palette.surface,
    borderRadius: radii.input,
    borderWidth: 1,
    borderColor: palette.line,
    paddingVertical: 13,
    paddingHorizontal: 18,
    fontSize: 16,
    color: palette.ink,
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  demoBadge: {
    backgroundColor: palette.surface,
    borderRadius: radii.pill,
    paddingVertical: 3,
    paddingHorizontal: 9,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: palette.plum,
  },
  demoBadgeText: {
    color: palette.plum,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
  },
  liveBadge: {
    backgroundColor: palette.peachDeep,
    borderRadius: radii.pill,
    paddingVertical: 3,
    paddingHorizontal: 9,
    alignSelf: 'flex-start',
  },
  liveBadgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
  },
  lostBadge: {
    backgroundColor: palette.plumSoft,
    borderRadius: radii.pill,
    paddingVertical: 3,
    paddingHorizontal: 9,
    alignSelf: 'flex-start',
  },
  lostBadgeText: { color: palette.plumDeep, fontSize: 11, fontWeight: '800', letterSpacing: 1 },
  foundBadge: {
    backgroundColor: palette.peachSoft,
    borderRadius: radii.pill,
    paddingVertical: 3,
    paddingHorizontal: 9,
    alignSelf: 'flex-start',
  },
  foundBadgeText: { color: palette.peachDeep, fontSize: 11, fontWeight: '800', letterSpacing: 1 },
  hubRow: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 8 },
  hubHeaderRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: 48, marginBottom: 6 },
  backBtn: { minWidth: 64, minHeight: 44, justifyContent: 'center' },
  backText: { fontSize: 15, fontWeight: '800', color: palette.plum },
  hubTitle: { fontFamily: 'Montserrat_800ExtraBold', fontSize: 24, color: palette.ink },
});
