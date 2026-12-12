import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTranslation } from '../context/I18nProvider';
import { testimonials } from '../data/salons';
import { colors, fonts, radius, shadows } from '../theme';
import Section from './Section';

export default function Testimonials({ layout }) {
  const { t } = useTranslation();
  const { isMobile, columns, gridGap, cardWidth } = layout;
  const titleSize = isMobile ? 32 : 42;

  return (
    <Section
      style={{
        paddingTop: isMobile ? 56 : 88,
        paddingBottom: isMobile ? 56 : 88,
      }}
    >
      <View style={styles.header}>
        <Text style={styles.eyebrow}>{t('testimonials.eyebrow')}</Text>
        <Text
          style={[
            styles.title,
            { fontSize: titleSize, lineHeight: Math.round(titleSize * 1.14) },
          ]}
        >
          {t('testimonials.title')}
        </Text>
      </View>

      <View style={[styles.grid, { gap: gridGap }]}>
        {testimonials.map((item) => (
          <View
            key={item.key}
            style={[styles.card, { width: columns > 1 ? cardWidth : '100%' }]}
          >
            <Text style={styles.quoteMark}>“</Text>
            <Text style={styles.quote}>{t(item.quoteKey)}</Text>
            <View style={styles.author}>
              <View style={styles.initials}>
                <Text style={styles.initialsLabel}>{item.initials}</Text>
              </View>
              <View style={styles.authorText}>
                <Text style={styles.authorName}>{t(item.authorKey)}</Text>
                <Text style={styles.authorRole}>{t(item.roleKey)}</Text>
              </View>
            </View>
          </View>
        ))}
      </View>
    </Section>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    maxWidth: 640,
    alignSelf: 'center',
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
    textAlign: 'center',
    fontFamily: fonts.display,
    fontWeight: '400',
    letterSpacing: -0.4,
    color: colors.ink,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 36,
  },
  card: {
    padding: 26,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.white,
    ...shadows.soft,
  },
  quoteMark: {
    fontFamily: fonts.display,
    fontSize: 46,
    lineHeight: 40,
    color: colors.gold,
  },
  quote: {
    marginTop: 6,
    fontFamily: fonts.display,
    fontStyle: 'italic',
    fontSize: 17,
    lineHeight: 27,
    color: colors.inkSoft,
  },
  author: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 24,
    paddingTop: 18,
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
  initials: {
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.claySoft,
  },
  initialsLabel: {
    fontFamily: fonts.body,
    fontSize: 13,
    fontWeight: '700',
    color: colors.clayDark,
  },
  authorText: {
    flex: 1,
  },
  authorName: {
    fontFamily: fonts.body,
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.ink,
  },
  authorRole: {
    marginTop: 2,
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.muted,
  },
});
