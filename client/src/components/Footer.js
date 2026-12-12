import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from '../context/I18nProvider';
import { footerColumns } from '../data/salons';
import { colors, fonts, radius } from '../theme';
import LanguageSwitcher from './LanguageSwitcher';
import Section from './Section';

const SOCIALS = [
  { key: 'instagram', icon: 'logo-instagram' },
  { key: 'facebook', icon: 'logo-facebook' },
  { key: 'pinterest', icon: 'logo-pinterest' },
];

export default function Footer({ layout, onLinkPress, onSocialPress }) {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const { isMobile, isDesktop } = layout;

  return (
    <View style={styles.wrapper}>
      <Section style={{ paddingTop: isMobile ? 48 : 72 }}>
        <View style={[styles.top, !isDesktop && styles.topStack]}>
          <View style={styles.brandBlock}>
            <View style={styles.brandRow}>
              <View style={styles.brandMark}>
                <Text style={styles.brandMarkText}>nb</Text>
              </View>
              <Text style={styles.brandName}>{t('brand.name')}</Text>
            </View>
            <Text style={styles.tagline}>{t('footer.tagline')}</Text>

            <View style={styles.socials}>
              {SOCIALS.map((social) => (
                <Pressable
                  key={social.key}
                  onPress={() => onSocialPress?.(social.key)}
                  accessibilityRole="link"
                  accessibilityLabel={social.key}
                  style={({ pressed, hovered }) => [
                    styles.social,
                    (pressed || hovered) && styles.socialHover,
                  ]}
                >
                  <Ionicons
                    name={social.icon}
                    size={17}
                    color={colors.onDark}
                  />
                </Pressable>
              ))}
            </View>
          </View>

          <View style={styles.columns}>
            {footerColumns.map((column) => (
              <View key={column.key} style={styles.column}>
                <Text style={styles.columnTitle}>{t(column.titleKey)}</Text>
                {column.links.map((link) => (
                  <Pressable
                    key={link.key}
                    onPress={() => onLinkPress?.(link.key)}
                    accessibilityRole="link"
                    style={({ pressed }) => [
                      styles.link,
                      pressed && styles.linkPressed,
                    ]}
                  >
                    <Text style={styles.linkLabel}>{t(link.labelKey)}</Text>
                  </Pressable>
                ))}
              </View>
            ))}
          </View>
        </View>

        <View style={styles.divider} />

        <View style={[styles.bottom, isMobile && styles.bottomStack]}>
          <Text style={styles.legal}>{t('footer.rights')}</Text>
          <Text style={styles.made}>{t('footer.made')}</Text>
          <LanguageSwitcher compact />
        </View>

        <View style={{ height: insets.bottom + 16 }} />
      </Section>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    backgroundColor: colors.ink,
  },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 48,
  },
  topStack: {
    flexDirection: 'column',
    gap: 36,
  },
  brandBlock: {
    flex: 1,
    maxWidth: 320,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  brandMark: {
    width: 34,
    height: 34,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: 'rgba(251, 247, 241, 0.32)',
    backgroundColor: 'rgba(251, 247, 241, 0.07)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandMarkText: {
    fontFamily: fonts.display,
    fontStyle: 'italic',
    fontSize: 17,
    color: colors.goldSoft,
    marginTop: -2,
  },
  brandName: {
    fontFamily: fonts.display,
    fontSize: 18,
    letterSpacing: 0.3,
    color: colors.cream,
  },
  tagline: {
    marginTop: 16,
    fontFamily: fonts.body,
    fontSize: 13.5,
    lineHeight: 22,
    color: colors.onDarkSoft,
  },
  socials: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 20,
  },
  social: {
    width: 38,
    height: 38,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: 'rgba(251, 247, 241, 0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  socialHover: {
    backgroundColor: 'rgba(251, 247, 241, 0.12)',
  },
  columns: {
    flex: 1.4,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 32,
  },
  column: {
    minWidth: 120,
  },
  columnTitle: {
    fontFamily: fonts.body,
    fontSize: 10.5,
    fontWeight: '700',
    letterSpacing: 1.4,
    textTransform: 'uppercase',
    color: 'rgba(251, 247, 241, 0.45)',
  },
  link: {
    marginTop: 12,
  },
  linkPressed: {
    opacity: 0.6,
  },
  linkLabel: {
    fontFamily: fonts.body,
    fontSize: 13.5,
    color: colors.onDark,
  },
  divider: {
    width: '100%',
    height: 1,
    marginTop: 40,
    backgroundColor: 'rgba(251, 247, 241, 0.12)',
  },
  bottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
    marginTop: 24,
  },
  bottomStack: {
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  legal: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.onDarkSoft,
  },
  made: {
    flex: 1,
    textAlign: 'center',
    fontFamily: fonts.body,
    fontSize: 12,
    color: 'rgba(251, 247, 241, 0.4)',
  },
});
