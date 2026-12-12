import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  ScrollView,
  StyleSheet,
  View,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from '../context/I18nProvider';
import { featuredSalons } from '../data/salons';
import { colors, getResponsiveLayout } from '../theme';
import Hero from '../components/Hero';
import Categories from '../components/Categories';
import FeaturedSalons from '../components/FeaturedSalons';
import PlatformSection from '../components/PlatformSection';
import Testimonials from '../components/Testimonials';
import CtaSection from '../components/CtaSection';
import Footer from '../components/Footer';
import Toast from '../components/Toast';

export default function HomeScreen() {
  const { width } = useWindowDimensions();
  const layout = getResponsiveLayout(width);
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();

  const scrollRef = useRef(null);
  const offsets = useRef({ categories: 0, featured: 0, platform: 0 });

  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (!toast) return undefined;
    const timeout = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timeout);
  }, [toast]);

  const notify = useCallback((message) => {
    setToast({ id: Date.now(), message });
  }, []);

  const scrollTo = useCallback((section) => {
    const y = offsets.current[section];
    if (typeof y !== 'number') return;
    scrollRef.current?.scrollTo({ y: Math.max(y - 6, 0), animated: true });
  }, []);

  const handleCategoriesLayout = useCallback((event) => {
    offsets.current.categories = event.nativeEvent.layout.y;
  }, []);

  const handleFeaturedLayout = useCallback((event) => {
    offsets.current.featured = event.nativeEvent.layout.y;
  }, []);

  const handlePlatformLayout = useCallback((event) => {
    offsets.current.platform = event.nativeEvent.layout.y;
  }, []);

  const filteredSalons = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return featuredSalons.filter((salon) => {
      const matchesCategory =
        activeCategory === 'all' || salon.tags.includes(activeCategory);
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      const haystack = [
        salon.name,
        salon.city,
        t(`countries.${salon.countryCode}`),
        ...salon.tags.map((tag) => t(`salon.${tag}`)),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    });
  }, [activeCategory, query, t]);

  const handleSearch = useCallback(() => {
    scrollTo('featured');
  }, [scrollTo]);

  const handleCityPress = useCallback(
    (city) => {
      setQuery(city);
      scrollTo('featured');
    },
    [scrollTo],
  );

  const handleSelectCategory = useCallback(
    (categoryKey) => {
      setActiveCategory((current) =>
        current === categoryKey ? 'all' : categoryKey,
      );
      scrollTo('featured');
    },
    [scrollTo],
  );

  const handleViewAll = useCallback(() => {
    setQuery('');
    setActiveCategory('all');
    scrollTo('featured');
  }, [scrollTo]);

  const handleBookSalon = useCallback(
    (salon) => {
      notify(t('toast.booking', { salon: salon.name }));
    },
    [notify, t],
  );

  const handleSoon = useCallback(() => {
    notify(t('toast.soon'));
  }, [notify, t]);

  const handleNavPress = useCallback(
    (target) => {
      if (target === 'top') {
        scrollRef.current?.scrollTo({ y: 0, animated: true });
        return;
      }
      if (target === 'categories' || target === 'featured' || target === 'platform') {
        scrollTo(target);
        return;
      }
      scrollTo('featured');
    },
    [scrollTo],
  );

  return (
    <View style={styles.root}>
      <ScrollView
        ref={scrollRef}
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Hero
          layout={layout}
          query={query}
          onChangeQuery={setQuery}
          onSubmitSearch={handleSearch}
          onCityPress={handleCityPress}
          onFindSalon={() => scrollTo('featured')}
          onExplore={() => scrollTo('platform')}
          onNavPress={handleNavPress}
          onSignIn={handleSoon}
          onGetStarted={handleSoon}
        />

        <Categories
          layout={layout}
          activeCategory={activeCategory}
          onSelectCategory={handleSelectCategory}
          onLayout={handleCategoriesLayout}
        />

        <FeaturedSalons
          layout={layout}
          salons={filteredSalons}
          onBookSalon={handleBookSalon}
          onViewAll={handleViewAll}
          onLayout={handleFeaturedLayout}
        />

        <PlatformSection
          layout={layout}
          onStart={handleSoon}
          onLayout={handlePlatformLayout}
        />

        <Testimonials layout={layout} />

        <CtaSection
          layout={layout}
          onPrimary={handleSoon}
          onSecondary={handleSoon}
        />

        <Footer
          layout={layout}
          onLinkPress={handleSoon}
          onSocialPress={handleSoon}
        />
      </ScrollView>

      <Toast message={toast?.message} bottom={insets.bottom + 20} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.cream,
  },
  scroll: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    backgroundColor: colors.cream,
  },
});
