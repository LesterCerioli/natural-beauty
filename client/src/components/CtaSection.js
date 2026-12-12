import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from '../context/I18nProvider';
import { ctaImage, imagePlaceholder } from '../data/salons';
import { colors, fonts, radius, shadows } from '../theme';
import Section from './Section';

export default function CtaSection({ layout, onPrimary, onSecondary }) {
  const { t } = useTranslation();
  const { isMobile } = layout;
  const titleSize = isMobile ? 32 : 46;

  return (
    <Section style={{ paddingBottom: isMobile ? 64 : 96 }}>
      <View style={[styles.card, shadows.card]}>
        <Image
          source={{ uri: ctaImage }}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          transition={400}
          cachePolicy="memory-disk"
          placeholder={{ blurhash: imagePlaceholder }}
          placeholderContentFit="cover"
          alt=""
        />
        <LinearGradient
          colors={[
            'rgba(28, 22, 19, 0.92)',
            'rgba(64, 42, 32, 0.72)',
            'rgba(116, 68, 46, 0.6)',
          ]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />

        <View
          style={[
            styles.content,
            { padding: isMobile ? 28 : 56, maxWidth: isMobile ? '100%' : 640 },
          ]}
        >
          <Text style={styles.eyebrow}>{t('cta.eyebrow')}</Text>
          <Text
            style={[
              styles.title,
              { fontSize: titleSize, lineHeight: Math.round(titleSize * 1.12) },
            ]}
          >
            {t('cta.title')}
          </Text>
          <Text style={styles.subtitle}>{t('cta.subtitle')}</Text>

          <View style={styles.actions}>
            <Pressable
              onPress={onPrimary}
              accessibilityRole="button"
              style={({ pressed, hovered }) => [
                styles.primary,
                (pressed || hovered) && styles.primaryHover,
              ]}
            >
              <Text style={styles.primaryLabel}>{t('cta.primary')}</Text>
              <Ionicons name="arrow-forward" size={16} color={colors.ink} />
            </Pressable>
            <Pressable
              onPress={onSecondary}
              accessibilityRole="button"
              style={({ pressed, hovered }) => [
                styles.secondary,
                (pressed || hovered) && styles.secondaryHover,
              ]}
            >
              <Text style={styles.secondaryLabel}>{t('cta.secondary')}</Text>
            </Pressable>
          </View>

          <View style={styles.trust}>
            <Ionicons
              name="checkmark-circle"
              size={16}
              color={colors.goldSoft}
            />
            <Text style={styles.trustLabel}>{t('cta.trust')}</Text>
          </View>
        </View>
      </View>
    </Section>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    minHeight: 420,
    borderRadius: radius.xl,
    overflow: 'hidden',
    justifyContent: 'center',
    backgroundColor: colors.ink,
  },
  content: {
    width: '100%',
  },
  eyebrow: {
    fontFamily: fonts.body,
    fontSize: 11.5,
    fontWeight: '700',
    letterSpacing: 1.8,
    textTransform: 'uppercase',
    color: colors.goldSoft,
  },
  title: {
    marginTop: 14,
    maxWidth: 560,
    fontFamily: fonts.display,
    fontWeight: '400',
    letterSpacing: -0.4,
    color: colors.cream,
  },
  subtitle: {
    marginTop: 16,
    maxWidth: 500,
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 25,
    color: colors.onDark,
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 28,
  },
  primary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: radius.pill,
    backgroundColor: colors.cream,
  },
  primaryHover: {
    opacity: 0.9,
  },
  primaryLabel: {
    fontFamily: fonts.body,
    fontSize: 14,
    fontWeight: '700',
    color: colors.ink,
  },
  secondary: {
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: 'rgba(251, 247, 241, 0.45)',
    backgroundColor: 'rgba(251, 247, 241, 0.06)',
  },
  secondaryHover: {
    backgroundColor: 'rgba(251, 247, 241, 0.16)',
  },
  secondaryLabel: {
    fontFamily: fonts.body,
    fontSize: 14,
    fontWeight: '600',
    color: colors.cream,
  },
  trust: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 24,
  },
  trustLabel: {
    fontFamily: fonts.body,
    fontSize: 12.5,
    color: colors.onDark,
  },
});
