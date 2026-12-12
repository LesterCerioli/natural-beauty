import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from '../context/I18nProvider';
import { colors, fonts, radius, shadows } from '../theme';
import { heroImage, imagePlaceholder } from '../data/salons';
import Header from './Header';
import SearchBar from './SearchBar';

export default function Hero({
  layout,
  query,
  onChangeQuery,
  onSubmitSearch,
  onCityPress,
  onFindSalon,
  onExplore,
  onNavPress,
  onSignIn,
  onGetStarted,
}) {
  const { t } = useTranslation();
  const { isMobile, heroTitleSize, gutter } = layout;

  const stats = [
    { label: t('stats.salons'), value: t('stats.salonsValue') },
    { label: t('stats.countries'), value: t('stats.countriesValue') },
    { label: t('stats.rating'), value: t('stats.ratingValue') },
    { label: t('stats.bookings'), value: t('stats.bookingsValue') },
  ];

  return (
    <View style={[styles.hero, { minHeight: isMobile ? 680 : 720 }]}>
      <Image
        source={{ uri: heroImage }}
        style={StyleSheet.absoluteFill}
        contentFit="cover"
        transition={500}
        cachePolicy="memory-disk"
        placeholder={{ blurhash: imagePlaceholder }}
        placeholderContentFit="cover"
        alt=""
      />
      <LinearGradient
        colors={[
          'rgba(20, 15, 12, 0.9)',
          'rgba(20, 15, 12, 0.5)',
          'rgba(20, 15, 12, 0.9)',
        ]}
        locations={[0, 0.45, 1]}
        style={StyleSheet.absoluteFill}
      />
      <LinearGradient
        colors={[
          'rgba(19, 14, 11, 0.82)',
          'rgba(19, 14, 11, 0.28)',
          'rgba(19, 14, 11, 0.06)',
        ]}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={StyleSheet.absoluteFill}
      />

      <Header
        onNavPress={onNavPress}
        onSignIn={onSignIn}
        onGetStarted={onGetStarted}
      />

      <View
        style={[
          styles.content,
          {
            paddingHorizontal: gutter,
            paddingTop: isMobile ? 132 : 168,
            paddingBottom: isMobile ? 48 : 72,
          },
        ]}
      >
        <View style={styles.contentInner}>
          <View style={styles.badge}>
            <View style={styles.badgeDot} />
            <Text style={styles.badgeLabel}>{t('hero.badge')}</Text>
          </View>

          <Text
            style={[
              styles.title,
              { fontSize: heroTitleSize, lineHeight: heroTitleSize * 1.04 },
            ]}
          >
            {t('hero.title')}
            {'\n'}
            <Text style={styles.titleAccent}>{t('hero.titleAccent')}</Text>
          </Text>

          <Text style={styles.subtitle}>{t('hero.subtitle')}</Text>

          <View style={styles.searchWrap}>
            <SearchBar
              value={query}
              onChangeText={onChangeQuery}
              onSubmit={onSubmitSearch}
              onCityPress={onCityPress}
              isMobile={isMobile}
            />
          </View>

          <View style={styles.actions}>
            <Pressable
              onPress={onFindSalon}
              accessibilityRole="button"
              style={({ pressed, hovered }) => [
                styles.primary,
                isMobile && styles.actionFull,
                (pressed || hovered) && styles.primaryHover,
              ]}
            >
              <Text style={styles.primaryLabel}>{t('hero.primaryCta')}</Text>
              <Ionicons name="arrow-forward" size={16} color={colors.white} />
            </Pressable>
            <Pressable
              onPress={onExplore}
              accessibilityRole="button"
              style={({ pressed, hovered }) => [
                styles.secondary,
                isMobile && styles.actionFull,
                (pressed || hovered) && styles.secondaryHover,
              ]}
            >
              <Ionicons name="compass-outline" size={17} color={colors.cream} />
              <Text style={styles.secondaryLabel}>
                {t('hero.secondaryCta')}
              </Text>
            </Pressable>
          </View>

          <View style={[styles.stats, isMobile && styles.statsMobile]}>
            {stats.map((stat, index) => (
              <View
                key={stat.label}
                style={[
                  styles.stat,
                  isMobile
                    ? styles.statMobile
                    : index > 0
                      ? styles.statDesktop
                      : null,
                ]}
              >
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    width: '100%',
    justifyContent: 'flex-end',
    overflow: 'hidden',
    backgroundColor: colors.ink,
  },
  content: {
    width: '100%',
    maxWidth: 1296,
    alignSelf: 'center',
  },
  contentInner: {
    width: '100%',
    maxWidth: 660,
  },
  badge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: 'rgba(251, 247, 241, 0.22)',
    backgroundColor: 'rgba(251, 247, 241, 0.1)',
  },
  badgeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.gold,
  },
  badgeLabel: {
    fontFamily: fonts.body,
    fontSize: 10.5,
    fontWeight: '700',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    color: 'rgba(251, 247, 241, 0.86)',
  },
  title: {
    marginTop: 24,
    fontFamily: fonts.display,
    fontWeight: '400',
    letterSpacing: -0.5,
    color: colors.cream,
  },
  titleAccent: {
    fontFamily: fonts.display,
    fontStyle: 'italic',
    color: colors.goldSoft,
  },
  subtitle: {
    marginTop: 18,
    maxWidth: 560,
    fontFamily: fonts.body,
    fontSize: 16.5,
    lineHeight: 28,
    color: 'rgba(251, 247, 241, 0.8)',
  },
  searchWrap: {
    marginTop: 28,
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 12,
    marginTop: 20,
  },
  primary: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingHorizontal: 26,
    paddingVertical: 15,
    borderRadius: radius.pill,
    backgroundColor: colors.clay,
    ...shadows.soft,
  },
  primaryHover: {
    backgroundColor: colors.clayDark,
  },
  primaryLabel: {
    fontFamily: fonts.body,
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.2,
    color: colors.white,
  },
  secondary: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    paddingHorizontal: 24,
    paddingVertical: 15,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: 'rgba(251, 247, 241, 0.4)',
    backgroundColor: 'rgba(251, 247, 241, 0.06)',
  },
  secondaryHover: {
    backgroundColor: 'rgba(251, 247, 241, 0.14)',
  },
  secondaryLabel: {
    fontFamily: fonts.body,
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.2,
    color: colors.cream,
  },
  actionFull: {
    flexGrow: 1,
    flexBasis: '100%',
  },
  stats: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 38,
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: 'rgba(251, 247, 241, 0.18)',
    maxWidth: 620,
  },
  statsMobile: {
    flexWrap: 'wrap',
    rowGap: 20,
    marginTop: 30,
  },
  stat: {
    paddingRight: 28,
  },
  statDesktop: {
    paddingLeft: 28,
    borderLeftWidth: 1,
    borderLeftColor: 'rgba(251, 247, 241, 0.16)',
  },
  statMobile: {
    width: '50%',
    paddingRight: 0,
    paddingLeft: 0,
  },
  statValue: {
    fontFamily: fonts.display,
    fontSize: 26,
    color: colors.cream,
  },
  statLabel: {
    marginTop: 4,
    fontFamily: fonts.body,
    fontSize: 10.5,
    fontWeight: '600',
    letterSpacing: 1.1,
    textTransform: 'uppercase',
    color: 'rgba(251, 247, 241, 0.62)',
  },
});
