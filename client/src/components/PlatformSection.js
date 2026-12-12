import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from '../context/I18nProvider';
import { platformFeatures } from '../data/salons';
import { colors, fonts, radius } from '../theme';
import Section from './Section';

export default function PlatformSection({ layout, onStart, onLayout }) {
  const { t } = useTranslation();
  const { isMobile, isDesktop } = layout;
  const titleSize = isMobile ? 32 : 44;

  return (
    <View style={styles.section} onLayout={onLayout}>
      <LinearGradient
        colors={['#1D1714', '#2A211B', '#1B1512']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      <Section
        style={{
          paddingTop: isMobile ? 56 : 88,
          paddingBottom: isMobile ? 56 : 88,
        }}
      >
        <View style={[styles.row, !isDesktop && styles.rowStack]}>
          <View style={styles.copy}>
            <Text style={styles.eyebrow}>{t('platform.eyebrow')}</Text>
            <Text
              style={[
                styles.title,
                { fontSize: titleSize, lineHeight: Math.round(titleSize * 1.12) },
              ]}
            >
              {t('platform.title')}
            </Text>
            <Text style={styles.subtitle}>{t('platform.subtitle')}</Text>

            <Pressable
              onPress={onStart}
              accessibilityRole="button"
              style={({ pressed, hovered }) => [
                styles.cta,
                (pressed || hovered) && styles.ctaHover,
              ]}
            >
              <Text style={styles.ctaLabel}>{t('platform.cta')}</Text>
              <Ionicons name="arrow-forward" size={16} color={colors.ink} />
            </Pressable>
            <Text style={styles.note}>{t('platform.note')}</Text>
          </View>

          <View style={styles.grid}>
            {platformFeatures.map((feature) => (
              <View
                key={feature.key}
                style={[
                  styles.feature,
                  { flexBasis: isMobile ? '100%' : '46%' },
                ]}
              >
                <View style={styles.featureIcon}>
                  <Ionicons
                    name={feature.icon}
                    size={20}
                    color={colors.gold}
                  />
                </View>
                <Text style={styles.featureTitle}>
                  {t(feature.titleKey)}
                </Text>
                <Text style={styles.featureDescription}>
                  {t(feature.descriptionKey)}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </Section>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    width: '100%',
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 56,
  },
  rowStack: {
    flexDirection: 'column',
    gap: 36,
  },
  copy: {
    flex: 0.9,
    maxWidth: 440,
  },
  eyebrow: {
    fontFamily: fonts.body,
    fontSize: 11.5,
    fontWeight: '700',
    letterSpacing: 1.8,
    textTransform: 'uppercase',
    color: colors.gold,
  },
  title: {
    marginTop: 14,
    fontFamily: fonts.display,
    fontWeight: '400',
    letterSpacing: -0.4,
    color: colors.cream,
  },
  subtitle: {
    marginTop: 16,
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 25,
    color: colors.onDark,
  },
  cta: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    marginTop: 28,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: radius.pill,
    backgroundColor: colors.cream,
  },
  ctaHover: {
    opacity: 0.9,
  },
  ctaLabel: {
    fontFamily: fonts.body,
    fontSize: 14,
    fontWeight: '700',
    color: colors.ink,
  },
  note: {
    marginTop: 12,
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.onDarkSoft,
  },
  grid: {
    flex: 1.1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  feature: {
    flexGrow: 1,
    minWidth: 200,
    padding: 22,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(251, 247, 241, 0.1)',
    backgroundColor: 'rgba(251, 247, 241, 0.05)',
  },
  featureIcon: {
    width: 42,
    height: 42,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(201, 162, 94, 0.14)',
  },
  featureTitle: {
    marginTop: 16,
    fontFamily: fonts.body,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.1,
    color: colors.cream,
  },
  featureDescription: {
    marginTop: 8,
    fontFamily: fonts.body,
    fontSize: 13.5,
    lineHeight: 21,
    color: colors.onDarkSoft,
  },
});
