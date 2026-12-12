import React from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import { getResponsiveLayout, MAX_SECTION_WIDTH } from '../theme';

export default function Section({ children, style, onLayout }) {
  const { width } = useWindowDimensions();
  const { gutter } = getResponsiveLayout(width);

  return (
    <View style={[styles.outer, style]} onLayout={onLayout}>
      <View style={[styles.inner, { paddingHorizontal: gutter }]}>
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    width: '100%',
  },
  inner: {
    width: '100%',
    maxWidth: MAX_SECTION_WIDTH,
    alignSelf: 'center',
  },
});
