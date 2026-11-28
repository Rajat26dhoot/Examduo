import React, { useEffect, useMemo, useState } from 'react';
import { BackHandler, Image, Pressable, ScrollView, StatusBar, TextInput, View } from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import AppText from '../components/AppText';
import CourseCard from '../components/CourseCard';
import PracticeScreen from './PracticeScreen';
import { useWifiStatusToast } from '../hooks/useWifiStatusToast';
import { CATEGORIES, COURSES, TABS, YEARS } from '../data/home';
import { BLUE, DARK_BLUE, ROUNDED_FONT } from '../theme/tokens';
import styles from './styles';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const [webVisible, setWebVisible] = useState(false);
  const [webChecking, setWebChecking] = useState(false);
  const [webError, setWebError] = useState(null);
  const [webLoading, setWebLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [selectionCourse, setSelectionCourse] = useState('JEE Main');
  const [year, setYear] = useState('2026');
  const [tab, setTab] = useState('Home');
  const [wifiToast, setWifiToast] = useState(null);
  useWifiStatusToast(setWifiToast);

  useEffect(() => {
    if (!webVisible) return undefined;
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      setWebVisible(false);
      return true;
    });
    return () => subscription.remove();
  }, [webVisible]);

  const filteredCourses = useMemo(() => COURSES.filter((course) =>
    course.title.toLowerCase().includes(search.trim().toLowerCase()) || !search.trim()
  ), [search]);

  const openPractice = async () => {
    setWebVisible(true);
    setWebError(null);
    setWebLoading(false);
    setWebChecking(true);
    try {
      const network = await NetInfo.fetch();
      if (network.isConnected === false || network.isInternetReachable === false) {
        setWebError('You appear to be offline. Connect to Wi-Fi or mobile data, then try again.');
      }
    } catch (_error) {
      // Let the WebView try loading if connectivity cannot be checked.
    } finally {
      setWebChecking(false);
    }
  };

  const closePractice = () => {
    setWebVisible(false);
    setWebError(null);
  };

  if (webVisible) {
    return <PracticeScreen checking={webChecking} error={webError} loading={webLoading} onClose={closePractice} onOpenPractice={openPractice} onSetError={setWebError} onSetLoading={setWebLoading} />;
  }

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      {wifiToast ? (
        <View style={styles.toast}>
          <Ionicons name={wifiToast.startsWith('Connected') ? 'wifi' : 'wifi-outline'} size={18} color="#fff" />
          <AppText style={styles.toastText}>{wifiToast}</AppText>
        </View>
      ) : null}

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: 110 + insets.bottom }]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.topRow}>
          <View style={styles.greeting}>
            <View style={styles.profileAvatar}>
              <Image source={require('../../assets/profile.png')} style={styles.profileImage} resizeMode="cover" />
            </View>
            <View>
              <AppText style={styles.greetingTitle}>Hi, Harsh</AppText>
              <Pressable style={styles.examSelector}>
                <AppText style={styles.examSelectorText}>JEE Main · Target 2027</AppText>
                <Ionicons name="chevron-down" size={15} color={BLUE} />
              </Pressable>
            </View>
          </View>
          <View style={styles.topActions}>
            <Pressable style={styles.headerIcon} accessibilityRole="button" accessibilityLabel="Cart">
              <Image source={require('../../assets/cart.png')} style={styles.headerImage} resizeMode="contain" />
            </Pressable>
            <Pressable style={styles.headerIcon} accessibilityRole="button" accessibilityLabel="Notifications">
              <Image source={require('../../assets/bellicon.png')} style={styles.headerImage} resizeMode="contain" />
            </Pressable>
          </View>
        </View>

        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={18} color="#888" />
          <TextInput
            style={[styles.searchInput, { fontFamily: ROUNDED_FONT }]}
            value={search}
            onChangeText={setSearch}
            placeholder="Search courses, test series"
            placeholderTextColor="#929292"
            returnKeyType="search"
          />
        </View>

        <View style={styles.heroWrap}>
          <View style={styles.hero}>
            <Image source={require('../../assets/mid.png')} style={styles.heroArtwork} resizeMode="stretch" />
            <Pressable
              onPress={openPractice}
              style={styles.heroButtonHitbox}
              accessibilityRole="button"
              accessibilityLabel="Enroll in UTS-I Ultimate Test Series"
            />
          </View>
        </View>

        <AppText style={styles.sectionTitle}>Recommended for you</AppText>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryRow}>
          {CATEGORIES.map((item) => (
            <Pressable key={item} onPress={() => setCategory(item)} style={[styles.categoryChip, category === item && styles.categorySelected]}>
              <AppText style={[styles.categoryText, category === item && styles.categoryTextSelected]}>{item}</AppText>
            </Pressable>
          ))}
          <Pressable style={styles.categoryChip}><AppText style={styles.categoryText}>More</AppText></Pressable>
        </ScrollView>

        <View style={styles.courseList}>
          {filteredCourses.map((course) => <CourseCard key={course.id} course={course} onEnroll={openPractice} />)}
          {filteredCourses.length === 0 ? <AppText style={styles.emptyText}>No courses found</AppText> : null}
        </View>

        <AppText style={[styles.sectionTitle, styles.selectionHeading]}>Our selections</AppText>
        <View style={styles.selectionCard}>
          <View style={styles.selectionTabs}>
            {['JEE Main', 'JEE Advanced'].map((item) => (
              <Pressable key={item} onPress={() => setSelectionCourse(item)} style={[styles.selectionTab, selectionCourse === item && styles.selectionTabActive]}>
                <AppText style={[styles.selectionTabText, selectionCourse === item && styles.selectionTabTextActive]}>{item}</AppText>
              </Pressable>
            ))}
          </View>
          <AppText style={styles.selectionCount}>{year === '2026' ? '2004' : year === '2025' ? '1842' : '1638'}</AppText>
          <AppText style={styles.selectionCaption}>selections in {year}</AppText>
          <AppText style={styles.selectionSubcaption}>All ranks under AIR 25,000</AppText>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.yearRow}>
            {YEARS.map((item) => (
              <Pressable key={item} onPress={() => setYear(item)} style={[styles.yearChip, item === year && styles.yearChipActive]}>
                <AppText style={[styles.yearText, item === year && styles.yearTextActive]}>{item}</AppText>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.studentRow}>
          <View style={styles.studentCard}>
            <AppText style={styles.studentAvatar}>🧑🏽‍🎓</AppText>
            <View style={styles.studentCopy}><AppText style={styles.studentName}>Udayan Goyal</AppText><AppText style={styles.studentCourse}>JEE Advanced 2026</AppText></View>
            <AppText style={styles.rankBadge}>AIR 66</AppText>
          </View>
          <View style={styles.studentCard}>
            <AppText style={styles.studentAvatar}>👩🏻‍🎓</AppText>
            <View style={styles.studentCopy}><AppText style={styles.studentName}>Dhruvi Chhabra</AppText><AppText style={styles.studentCourse}>JEE Advanced 2026</AppText></View>
            <AppText style={styles.rankBadge}>AIR 103</AppText>
          </View>
        </ScrollView>
      </ScrollView>

      <View style={[styles.bottomNav, { bottom: insets.bottom + 8 }]}>
        {TABS.map((item) => {
          const active = tab === item.label;
          return (
            <Pressable key={item.label} onPress={() => setTab(item.label)} style={styles.navItem}>
              <View style={[styles.navIconWrap, active && styles.navIconWrapActive]}>
                <Ionicons name={item.icon} size={22} color={active ? DARK_BLUE : '#929292'} />
              </View>
              <AppText style={[styles.navLabel, active && styles.navLabelActive]}>{item.label}</AppText>
            </Pressable>
          );
        })}
      </View>
    </SafeAreaView>
  );
}


