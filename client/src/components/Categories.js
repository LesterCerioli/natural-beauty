import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from '../context/I18nProvider';
import { categories } from '../data/salons';
import { colors, fonts, radius } from '../theme';
import Section from './Section';

export default function Categories({
  layout,
  activeCategory,
  onSelectCategory,
  onLayout,
}) {
  const { t } = useTranslation();
  const { isMobile } = layout;
  const titleSize = isMobile ? 32 : 42;

  return (
    <Section
      onLayout={onLayout}
      style={{
        paddingTop: isMobile ? 52 : 76,
        paddingBottom: isMobile ? 40 : 56,
      }}
    >
      <Text style={styles.eyebrow}>{t('categories.eyebrow')}</Text>
      <Text
        style={[
          styles.title,
          { fontSize: titleSize, lineHeight: Math.round(titleSize * 1.14) },
        ]}
      >
        {t('categories.title')}
      </Text>
      <Text style={styles.subtitle}>{t('categories.subtitle')}</Text>

      <View style={styles.chips}>
        {categories.map((category) => {
          const active = category.key === activeCategory;
          return (
            <Pressable
              key={category.key}
              onPress={() => onSelectCategory(category.key)}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              style={({ pressed, hovered }) => [
                styles.chip,
                active && styles.chipActive,
                (pressed || hovered) && !active && styles.chipHover,
              ]}
            >
              <Ionicons
                name={category.icon}
                size={16}
                color={active ? colors.white : colors.clay}
              />
              <Text style={[styles.chipLabel, active && styles.chipLabelActive]}>
                {t(category.labelKey)}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </Section>
  );
}

const styles = StyleSheet.create({
  eyebrow: {
    fontFamily: fonts.body,
    fontSize: 11.5,
    fontWeight: '700',
    letterSpacing: 1.8,
    textTransform: 'uppercase',
    color: colors.clayDark,
  },
  title: {
    marginTop: 12,
    maxWidth: 620,
    fontFamily: fonts.display,
    fontWeight: '400',
    letterSpacing: -0.4,
    color: colors.ink,
  },
  subtitle: {
    marginTop: 14,
    maxWidth: 540,
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 24,
    color: colors.muted,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 28,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.lineStrong,
    backgroundColor: colors.white,
  },
  chipActive: {
    borderColor: colors.clay,
    backgroundColor: colors.clay,
  },
  chipHover: {
    borderColor: colors.clay,
    backgroundColor: colors.claySoft,
  },
  chipLabel: {
    fontFamily: fonts.body,
    fontSize: 13.5,
    fontWeight: '600',
    color: colors.text,
  },
  chipLabelActive: {
    color: colors.white,
  },
});
