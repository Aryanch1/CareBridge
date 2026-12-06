import React from 'react';
import { View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { palette } from './theme';
/**
 * CareBridge mark: a care circle — a ring that CLOSES as `fill` (0 to 1)
 * grows. This is also the refresh motif: the ring arc fills while data
 * refreshes, and on web the header refresh button replays it.
 */
export function CareCircleMark({ size = 36, fill = 0.65 }: { size?: number; fill?: number }) {
  const stroke = Math.max(3, size * 0.1);
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const clamped = Math.max(0, Math.min(1, fill));
  return (
    <View style={{ width: size, height: size }}>
      <Svg width={size} height={size}>
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={palette.plumSoft} strokeWidth={stroke} fill="none" />
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={palette.plum} strokeWidth={stroke} fill="none"
          strokeDasharray={`${c * clamped} ${c}`} strokeLinecap="round" rotation={-90} originX={size / 2} originY={size / 2} />
        <Circle cx={size / 2} cy={size / 2} r={Math.max(2, size * 0.09)} fill={palette.peach} />
      </Svg>
    </View>
  );
}
