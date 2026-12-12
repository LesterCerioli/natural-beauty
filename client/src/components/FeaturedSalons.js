import React from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from '../context/I18nProvider';
import { colors, fonts, radius } from '../theme';
import Section from './Section';
import SalonCard from './SalonCard';

export default function FeaturedSalons({
  layout,
  salons,
  onBookSalon,
  onViewAll,
  onLayout,
}) {
  const { t } = useTranslation();
  const { isMobile, isDesktop, gridGap, cardWidth, innerWidth } = layout;
  const titleSize = isMobile ? 32 : 42;

  const mobileCardWidth = Math.min(
    innerWidth - 24,
    Math.max(innerWidth * 0.88, 260),
  );

  return (
    <Section
      onLayout={onLayout}
      style={{ paddingBottom: isMobile ? 64 : 96 }}
    >
      <View style={[styles.header, !isDesktop && styles.headerStack]}>
        <View style={styles.headerText}>
          <Text style={styles.eyebrow}>{t('featured.eyebrow')}</Text>
          <Text
            style={[
              styles.title,
              { fontSize: titleSize, lineHeight: Math.round(titleSize * 1.14) },
            ]}
          >
            {t('featured.title')}
          </Text>
          <Text style={styles.subtitle}>{t('featured.subtitle')}</Text>
        </View>

        <Pressable
          onPress={onViewAll}
          accessibilityRole="button"
          style={({ pressed, hovered }) => [
            styles.viewAll,
            (pressed || hovered) && styles.viewAllHover,
          ]}
        >
          <Text style={styles.viewAllLabel}>{t('featured.viewAll')}</Text>
          <Ionicons name="arrow-forward" size={15} color={colors.ink} />
        </Pressable>
      </View>

      {salons.length === 0 ? (
        <View style={styles.empty}>
          <View style={styles.emptyIcon}>
            <Ionicons name="search-outline" size={22} color={colors.clay} />
          </View>
          <Text style={styles.emptyText}>{t('featured.empty')}</Text>
        </View>
      ) : isMobile ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          decelerationRate="fast"
          snapToInterval={mobileCardWidth + 16}
          contentContainerStyle={styles.carousel}
          style={styles.carouselScroll}
        >
          {salons.map((salon) => (
            <SalonCard
              key={salon.id}
              salon={salon}
              width={mobileCardWidth}
              onPress={onBookSalon}
            />
          ))}
        </ScrollView>
      ) : (
        <View style={[styles.grid, { gap: gridGap }]}>
          {salons.map((salon) => (
            <SalonCard
              key={salon.id}
              salon={salon}
              width={cardWidth}
              onPress={onBookSalon}
            />
          ))}
        </View>
      )}
    </Section>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 24,
  },
  headerStack: {
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  headerText: {
    flex: 1,
  },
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
  viewAll: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.lineStrong,
    backgroundColor: colors.white,
  },
  viewAllHover: {
    borderColor: colors.clay,
    backgroundColor: colors.claySoft,
  },
  viewAllLabel: {
    fontFamily: fonts.body,
    fontSize: 13,
    fontWeight: '600',
    color: colors.ink,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 32,
  },
  carousel: {
    gap: 16,
    paddingVertical: 8,
    paddingRight: 4,
  },
  carouselScroll: {
    marginTop: 24,
    marginHorizontal: -4,
    paddingHorizontal: 4,
  },
  empty: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginTop: 32,
    padding: 22,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.white,
  },
  emptyIcon: {
    width: 44,
    height: 44,
    borderRadius: radius.pill,
    backgroundColor: colors.claySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    flex: 1,
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 22,
    color: colors.muted,
  },
});
