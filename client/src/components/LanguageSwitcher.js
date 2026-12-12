import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from '../context/I18nProvider';
import { SUPPORTED_LOCALES } from '../i18n';
import { colors, fonts, radius } from '../theme';

export default function LanguageSwitcher({ compact = false }) {
  const { locale, setLocale } = useTranslation();

  return (
    <View
      style={[styles.container, compact && styles.containerCompact]}
      accessibilityRole="radiogroup"
    >
      {SUPPORTED_LOCALES.map((option) => {
        const active = option.code === locale;
        return (
          <Pressable
            key={option.code}
            onPress={() => setLocale(option.code)}
            accessibilityRole="radio"
            accessibilityState={{ selected: active }}
            accessibilityLabel={option.name}
            style={({ pressed, hovered }) => [
              styles.option,
              compact && styles.optionCompact,
              active && styles.optionActive,
              (pressed || hovered) && !active && styles.optionHover,
            ]}
          >
            <Text style={[styles.label, active && styles.labelActive]}>
              {option.short}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 3,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: 'rgba(251, 247, 241, 0.28)',
    backgroundColor: 'rgba(21, 16, 13, 0.28)',
  },
  containerCompact: {
    padding: 2,
  },
  option: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: radius.pill,
  },
  optionCompact: {
    paddingHorizontal: 8,
    paddingVertical: 5,
  },
  optionActive: {
    backgroundColor: colors.cream,
  },
  optionHover: {
    backgroundColor: 'rgba(251, 247, 241, 0.16)',
  },
  label: {
    fontFamily: fonts.body,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    color: 'rgba(251, 247, 241, 0.82)',
  },
  labelActive: {
    color: colors.ink,
  },
});
