import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, radius, shadows } from '../theme';

export default function Toast({ message, bottom }) {
  if (!message) return null;

  return (
    <View
      pointerEvents="none"
      style={[styles.wrapper, { bottom }]}
      accessibilityLiveRegion="polite"
    >
      <View style={styles.toast}>
        <Ionicons name="checkmark-circle" size={18} color={colors.gold} />
        <Text style={styles.text}>{message}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
    paddingHorizontal: 20,
    zIndex: 50,
  },
  toast: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    maxWidth: 520,
    paddingHorizontal: 18,
    paddingVertical: 13,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: 'rgba(251, 247, 241, 0.14)',
    backgroundColor: colors.ink,
    ...shadows.float,
  },
  text: {
    flexShrink: 1,
    fontFamily: fonts.body,
    fontSize: 13,
    lineHeight: 19,
    color: colors.cream,
  },
});
