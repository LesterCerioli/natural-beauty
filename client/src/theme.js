import { Platform } from 'react-native';

export const colors = {
  ink: '#211B18',
  inkSoft: '#3A322D',
  cream: '#FBF7F1',
  creamDeep: '#F4EBDF',
  sand: '#EADCCB',
  white: '#FFFFFF',
  clay: '#C4795E',
  clayDark: '#A85C42',
  claySoft: '#F1DDD3',
  sage: '#77856F',
  gold: '#C9A25E',
  goldSoft: '#E8D3AC',
  text: '#2A231F',
  muted: '#756A62',
  line: 'rgba(42, 35, 31, 0.11)',
  lineStrong: 'rgba(42, 35, 31, 0.18)',
  success: '#5C7A5A',
  overlay: 'rgba(24, 18, 15, 0.55)',
  onDark: 'rgba(251, 247, 241, 0.78)',
  onDarkSoft: 'rgba(251, 247, 241, 0.58)',
  glass: 'rgba(255, 255, 255, 0.09)',
  glassLine: 'rgba(255, 255, 255, 0.18)',
};

const serifStack = 'Georgia, "Times New Roman", serif';
const sansStack =
  'system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';

export const fonts = {
  display: Platform.select({
    web: serifStack,
    ios: 'Georgia',
    android: 'serif',
    default: 'Georgia',
  }),
  body: Platform.select({
    web: sansStack,
    ios: 'System',
    android: 'sans-serif',
    default: 'System',
  }),
};

export const radius = {
  sm: 12,
  md: 18,
  lg: 24,
  xl: 32,
  pill: 999,
};

export const shadows = {
  soft: Platform.select({
    web: { boxShadow: '0 18px 40px rgba(33, 27, 24, 0.08)' },
    ios: {
      shadowColor: colors.ink,
      shadowOpacity: 0.08,
      shadowRadius: 18,
      shadowOffset: { width: 0, height: 10 },
    },
    android: { elevation: 4 },
    default: {},
  }),
  card: Platform.select({
    web: { boxShadow: '0 24px 60px rgba(33, 27, 24, 0.12)' },
    ios: {
      shadowColor: colors.ink,
      shadowOpacity: 0.14,
      shadowRadius: 26,
      shadowOffset: { width: 0, height: 14 },
    },
    android: { elevation: 7 },
    default: {},
  }),
  float: Platform.select({
    web: { boxShadow: '0 32px 80px rgba(20, 15, 12, 0.22)' },
    ios: {
      shadowColor: colors.ink,
      shadowOpacity: 0.22,
      shadowRadius: 34,
      shadowOffset: { width: 0, height: 18 },
    },
    android: { elevation: 12 },
    default: {},
  }),
};

export const MAX_SECTION_WIDTH = 1296;
export const MAX_CONTENT_WIDTH = 1200;

export function getResponsiveLayout(width) {
  const isMobile = width < 640;
  const isTablet = width >= 640 && width < 1024;
  const isDesktop = width >= 1024;

  const gutter = isMobile ? 20 : isTablet ? 32 : 48;
  const usable = Math.min(width, MAX_SECTION_WIDTH) - gutter * 2;
  const innerWidth = Math.min(usable, MAX_CONTENT_WIDTH);

  const columns = isDesktop ? 3 : isTablet ? 2 : 1;
  const gridGap = isDesktop ? 24 : isTablet ? 20 : 16;
  const cardWidth =
    columns > 1 ? (innerWidth - gridGap * (columns - 1)) / columns : innerWidth;

  const heroTitleSize = isMobile
    ? width < 380
      ? 40
      : 48
    : isTablet
      ? 62
      : width >= 1280
        ? 82
        : 72;

  return {
    width,
    isMobile,
    isTablet,
    isDesktop,
    gutter,
    innerWidth,
    columns,
    gridGap,
    cardWidth,
    heroTitleSize,
    sectionSpacing: isMobile ? 56 : isTablet ? 72 : 96,
  };
}
