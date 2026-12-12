import React from 'react';
import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from '../context/I18nProvider';
import { colors, fonts, radius, shadows } from '../theme';

const POPULAR_CITIES = ['saoPaulo', 'rio', 'newYork', 'miami'];

export default function SearchBar({
  value,
  onChangeText,
  onSubmit,
  onCityPress,
  isMobile,
}) {
  const { t } = useTranslation();

  return (
    <View style={styles.wrapper}>
      <View style={[styles.card, shadows.card, isMobile && styles.cardMobile]}>
        <View style={styles.field}>
          <View style={styles.iconCircle}>
            <Ionicons name="location-outline" size={18} color={colors.clay} />
          </View>
          <TextInput
            value={value}
            onChangeText={onChangeText}
            onSubmitEditing={onSubmit}
            placeholder={t('search.placeholder')}
            placeholderTextColor={colors.muted}
            returnKeyType="search"
            accessibilityLabel={t('search.label')}
            style={styles.input}
          />
        </View>

        <View style={[styles.divider, isMobile && styles.dividerMobile]} />

        <Pressable
          onPress={onSubmit}
          accessibilityRole="button"
          style={({ pressed, hovered }) => [
            styles.submit,
            isMobile && styles.submitMobile,
            (pressed || hovered) && styles.submitHover,
          ]}
        >
          <Ionicons name="search" size={17} color={colors.white} />
          <Text style={styles.submitLabel}>{t('search.button')}</Text>
        </Pressable>
      </View>

      <View style={styles.popular}>
        <Text style={styles.popularLabel}>{t('search.popular')}</Text>
        {POPULAR_CITIES.map((cityKey) => (
          <Pressable
            key={cityKey}
            onPress={() => onCityPress?.(t(`search.cities.${cityKey}`))}
            accessibilityRole="button"
            style={({ pressed }) => [
              styles.cityChip,
              pressed && styles.cityChipPressed,
            ]}
          >
            <Text style={styles.cityLabel}>{t(`search.cities.${cityKey}`)}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    maxWidth: 640,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    borderRadius: radius.lg,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.6)',
  },
  cardMobile: {
    flexDirection: 'column',
    alignItems: 'stretch',
    borderRadius: radius.xl,
  },
  field: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingLeft: 4,
    minHeight: 48,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: radius.pill,
    backgroundColor: colors.claySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    flex: 1,
    fontFamily: fonts.body,
    fontSize: 15,
    color: colors.text,
    paddingVertical: 10,
    paddingRight: 8,
    ...Platform.select({
      web: { outlineStyle: 'none' },
      default: {},
    }),
  },
  divider: {
    width: 1,
    height: 28,
    marginHorizontal: 10,
    backgroundColor: colors.line,
  },
  dividerMobile: {
    width: '100%',
    height: 1,
    marginHorizontal: 0,
    marginVertical: 4,
  },
  submit: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 22,
    paddingVertical: 14,
    borderRadius: radius.md,
    backgroundColor: colors.clay,
  },
  submitMobile: {
    borderRadius: radius.md,
  },
  submitHover: {
    backgroundColor: colors.clayDark,
  },
  submitLabel: {
    fontFamily: fonts.body,
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.2,
    color: colors.white,
  },
  popular: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 14,
  },
  popularLabel: {
    fontFamily: fonts.body,
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.6,
    color: 'rgba(251, 247, 241, 0.62)',
  },
  cityChip: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: 'rgba(251, 247, 241, 0.24)',
    backgroundColor: 'rgba(251, 247, 241, 0.06)',
  },
  cityChipPressed: {
    backgroundColor: 'rgba(251, 247, 241, 0.16)',
  },
  cityLabel: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: 'rgba(251, 247, 241, 0.86)',
  },
});
