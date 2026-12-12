import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from '../context/I18nProvider';
import { imagePlaceholder } from '../data/salons';
import { colors, fonts, radius, shadows } from '../theme';

const formatPrice = (price, currency, locale) => {
  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(price);
  } catch {
    return `${currency === 'BRL' ? 'R$' : '$'} ${price}`;
  }
};

const formatRating = (rating, locale) => {
  try {
    return new Intl.NumberFormat(locale, {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    }).format(rating);
  } catch {
    return rating.toFixed(1);
  }
};

export default function SalonCard({ salon, width, onPress }) {
  const { t, locale } = useTranslation();
  const price = formatPrice(salon.price, salon.currency, locale);
  const rating = formatRating(salon.rating, locale);

  return (
    <Pressable
      onPress={() => onPress?.(salon)}
      accessibilityRole="button"
      accessibilityLabel={`${salon.name}, ${salon.city}`}
      style={({ pressed, hovered }) => [
        styles.card,
        { width },
        hovered && styles.cardHover,
        pressed && styles.cardPressed,
      ]}
    >
      <View style={styles.imageWrap}>
        <Image
          source={{ uri: salon.image }}
          style={styles.image}
          contentFit="cover"
          transition={350}
          cachePolicy="memory-disk"
          placeholder={{ blurhash: imagePlaceholder }}
          placeholderContentFit="cover"
          alt={`${salon.name} salon interior`}
        />
        <LinearGradient
          colors={['rgba(25, 19, 16, 0.28)', 'rgba(25, 19, 16, 0)']}
          style={styles.imageShade}
        />

        <View style={styles.statusBadge}>
          <View
            style={[
              styles.statusDot,
              { backgroundColor: salon.openNow ? colors.success : colors.muted },
            ]}
          />
          <Text style={styles.statusLabel}>
            {salon.openNow ? t('featured.openNow') : t('featured.closed')}
          </Text>
        </View>

        <View style={styles.ratingBadge}>
          <Ionicons name="star" size={12} color={colors.gold} />
          <Text style={styles.ratingLabel}>{rating}</Text>
        </View>
      </View>

      <View style={styles.body}>
        <Text style={styles.name} numberOfLines={1}>
          {salon.name}
        </Text>

        <View style={styles.locationRow}>
          <Ionicons name="location-outline" size={14} color={colors.muted} />
          <Text style={styles.location} numberOfLines={1}>
            {salon.city}, {t(`countries.${salon.countryCode}`)}
          </Text>
        </View>

        <View style={styles.tags}>
          {salon.tags.map((tag) => (
            <View key={tag} style={styles.tag}>
              <Text style={styles.tagLabel}>{t(`salon.${tag}`)}</Text>
            </View>
          ))}
        </View>

        <View style={styles.footer}>
          <View>
            <Text style={styles.from}>{t('featured.from')}</Text>
            <Text style={styles.price}>{price}</Text>
          </View>
          <View style={styles.book}>
            <Text style={styles.bookLabel}>{t('featured.book')}</Text>
            <Ionicons name="arrow-forward" size={14} color={colors.cream} />
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    overflow: 'hidden',
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: 'rgba(42, 35, 31, 0.07)',
    ...shadows.soft,
  },
  cardHover: {
    transform: [{ translateY: -4 }],
    borderColor: colors.claySoft,
    ...shadows.card,
  },
  cardPressed: {
    transform: [{ scale: 0.995 }],
  },
  imageWrap: {
    height: 208,
    backgroundColor: colors.creamDeep,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageShade: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 90,
  },
  statusBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(251, 247, 241, 0.94)',
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusLabel: {
    fontFamily: fonts.body,
    fontSize: 10.5,
    fontWeight: '700',
    letterSpacing: 0.5,
    color: colors.ink,
  },
  ratingBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(25, 19, 16, 0.6)',
  },
  ratingLabel: {
    fontFamily: fonts.body,
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.cream,
  },
  body: {
    padding: 18,
  },
  name: {
    fontFamily: fonts.display,
    fontSize: 21,
    color: colors.ink,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 6,
  },
  location: {
    flex: 1,
    fontFamily: fonts.body,
    fontSize: 12.5,
    color: colors.muted,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 12,
  },
  tag: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: radius.pill,
    backgroundColor: colors.creamDeep,
  },
  tagLabel: {
    fontFamily: fonts.body,
    fontSize: 10.5,
    fontWeight: '600',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
    color: colors.inkSoft,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 12,
    marginTop: 18,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
  from: {
    fontFamily: fonts.body,
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 0.7,
    textTransform: 'uppercase',
    color: colors.muted,
  },
  price: {
    marginTop: 2,
    fontFamily: fonts.body,
    fontSize: 15.5,
    fontWeight: '700',
    color: colors.clayDark,
  },
  book: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingHorizontal: 15,
    paddingVertical: 9,
    borderRadius: radius.pill,
    backgroundColor: colors.ink,
  },
  bookLabel: {
    fontFamily: fonts.body,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.3,
    color: colors.cream,
  },
});
