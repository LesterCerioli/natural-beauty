import React from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from '../context/I18nProvider';
import {
  colors,
  fonts,
  getResponsiveLayout,
  MAX_SECTION_WIDTH,
  radius,
} from '../theme';
import LanguageSwitcher from './LanguageSwitcher';

const NAV_ITEMS = [
  { key: 'nav.discover', target: 'categories' },
  { key: 'nav.salons', target: 'featured' },
  { key: 'nav.platform', target: 'platform' },
  { key: 'nav.forBusiness', target: 'platform' },
];

export default function Header({ onNavPress, onSignIn, onGetStarted }) {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { isMobile, gutter } = getResponsiveLayout(width);

  return (
    <View
      style={[
        styles.container,
        { paddingTop: insets.top + (isMobile ? 12 : 18) },
      ]}
      pointerEvents="box-none"
    >
      <View
        style={[
          styles.row,
          {
            paddingHorizontal: gutter,
            maxWidth: MAX_SECTION_WIDTH,
          },
        ]}
      >
        <Pressable
          onPress={() => onNavPress?.('top')}
          accessibilityRole="link"
          accessibilityLabel={t('brand.name')}
          style={({ pressed }) => [styles.brand, pressed && styles.pressed]}
        >
          <View style={styles.brandMark}>
            <Text style={styles.brandMarkText}>nb</Text>
          </View>
          <Text style={[styles.brandName, isMobile && styles.brandNameCompact]}>
            {t('brand.name')}
          </Text>
        </Pressable>

        {!isMobile ? (
          <View style={styles.nav}>
            {NAV_ITEMS.map((item) => (
              <Pressable
                key={item.key}
                onPress={() => onNavPress?.(item.target)}
                accessibilityRole="link"
                style={({ pressed, hovered }) => [
                  styles.navLink,
                  (pressed || hovered) && styles.navLinkHover,
                ]}
              >
                <Text style={styles.navLabel}>{t(item.key)}</Text>
              </Pressable>
            ))}
          </View>
        ) : null}

        <View style={styles.actions}>
          <LanguageSwitcher compact={isMobile} />
          {!isMobile ? (
            <Pressable
              onPress={onSignIn}
              accessibilityRole="button"
              style={({ pressed }) => [
                styles.signIn,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.signInLabel}>{t('nav.signIn')}</Text>
            </Pressable>
          ) : null}
          <Pressable
            onPress={onGetStarted}
            accessibilityRole="button"
            style={({ pressed, hovered }) => [
              styles.getStarted,
              isMobile && styles.getStartedCompact,
              (pressed || hovered) && styles.getStartedHover,
            ]}
          >
            <Text style={styles.getStartedLabel}>
              {isMobile ? t('nav.start') : t('nav.getStarted')}
            </Text>
            {!isMobile ? (
              <Ionicons name="arrow-forward" size={14} color={colors.ink} />
            ) : null}
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 20,
  },
  row: {
    width: '100%',
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 24,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  brandMark: {
    width: 34,
    height: 34,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: 'rgba(251, 247, 241, 0.38)',
    backgroundColor: 'rgba(251, 247, 241, 0.08)',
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
  brandNameCompact: {
    fontSize: 16,
  },
  nav: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 26,
    marginLeft: 'auto',
  },
  navLink: {
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: 'transparent',
  },
  navLinkHover: {
    borderBottomColor: 'rgba(251, 247, 241, 0.55)',
  },
  navLabel: {
    fontFamily: fonts.body,
    fontSize: 13,
    fontWeight: '500',
    letterSpacing: 0.4,
    color: 'rgba(251, 247, 241, 0.84)',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  signIn: {
    paddingHorizontal: 6,
    paddingVertical: 8,
  },
  signInLabel: {
    fontFamily: fonts.body,
    fontSize: 13,
    fontWeight: '600',
    color: colors.cream,
  },
  getStarted: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: radius.pill,
    backgroundColor: colors.cream,
  },
  getStartedCompact: {
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  getStartedHover: {
    opacity: 0.9,
  },
  getStartedLabel: {
    fontFamily: fonts.body,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.4,
    color: colors.ink,
  },
  pressed: {
    opacity: 0.7,
  },
});
