import React, { useEffect, useState } from 'react';
import {
  View, Text, FlatList, TouchableOpacity, Image,
  StyleSheet, SafeAreaView, Dimensions, StatusBar, ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { courses } from '../data/courses';
import { RootStackParamList, Course, Mood, UserProfile } from '../types';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width - 48;

type Nav = NativeStackNavigationProp<RootStackParamList, 'Home'>;
const PROFILE_KEY = 'user_profile';

const MOOD_LABELS: Record<Mood, { label: string; icon: string }> = {
  calm: { label: '조용히 걷기', icon: '🌿' },
  thoughtful: { label: '생각이 많을 때', icon: '🤔' },
  energetic: { label: '활기차게', icon: '⚡' },
  curious: { label: '호기심 가득', icon: '🔍' },
  photo: { label: '사진 찍기 좋은', icon: '📷' },
};

const ALL_MOODS: Mood[] = ['calm', 'thoughtful', 'energetic', 'curious', 'photo'];

export default function HomeScreen() {
  const nav = useNavigation<Nav>();
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);

  useEffect(() => {
    (async () => {
      const stored = await AsyncStorage.getItem(PROFILE_KEY);
      if (stored) setProfile(JSON.parse(stored));
    })();
  }, []);

  const filteredCourses = selectedMood
    ? courses.filter((c) => c.moods.includes(selectedMood))
    : courses;

  const recommendedCourse = profile?.preferredMoods?.length
    ? courses.find((c) =>
        c.moods.some((m) => profile.preferredMoods.includes(m)),
      )
    : null;

  const renderMoodChip = (mood: Mood) => {
    const info = MOOD_LABELS[mood];
    const active = selectedMood === mood;
    return (
      <TouchableOpacity
        key={mood}
        style={[styles.moodChip, active && styles.moodChipActive]}
        onPress={() => setSelectedMood(active ? null : mood)}
      >
        <Text style={styles.moodIcon}>{info.icon}</Text>
        <Text style={[styles.moodLabel, active && styles.moodLabelActive]}>
          {info.label}
        </Text>
      </TouchableOpacity>
    );
  };

  const renderCourse = ({ item }: { item: Course }) => (
    <TouchableOpacity
      activeOpacity={0.9}
      style={styles.card}
      onPress={() => nav.navigate('CourseMap', { courseId: item.id })}
    >
      <Image source={{ uri: item.coverImage }} style={styles.cardImage} />
      <View style={styles.cardOverlay}>
        <View style={styles.cardBadge}>
          <Text style={styles.badgeText}>
            {item.difficulty === 'easy' ? '초급' : '중급'}
          </Text>
        </View>
        <View style={styles.docentBadge}>
          <Text style={styles.docentIcon}>{item.docent.avatar}</Text>
          <Text style={styles.docentName}>{item.docent.name}</Text>
        </View>
        <Text style={styles.cardTitle}>{item.title}</Text>
        <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
        <View style={styles.cardMeta}>
          <Text style={styles.metaText}>⏱ {item.estimatedTime}분</Text>
          <Text style={styles.metaText}>📍 {item.spotCount}개 장소</Text>
        </View>
        <View style={styles.moodTags}>
          {item.moods.map((m) => (
            <View key={m} style={styles.moodTag}>
              <Text style={styles.moodTagText}>
                {MOOD_LABELS[m].icon} {MOOD_LABELS[m].label}
              </Text>
            </View>
          ))}
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.logo}>로컬 AI 도슨트</Text>
          <Text style={styles.tagline}>걸어야 열리는 이야기</Text>
        </View>

        <View style={styles.hero}>
          <Text style={styles.heroTitle}>오늘의 기분은 어떤가요?</Text>
          <Text style={styles.heroSub}>기분에 맞는 코스를 추천해드립니다</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.moodRow}
        >
          {ALL_MOODS.map(renderMoodChip)}
        </ScrollView>

        {recommendedCourse && !selectedMood && (
          <View style={styles.recommendBanner}>
            <Text style={styles.recommendTitle}>🎯 맞춤 추천</Text>
            <Text style={styles.recommendText}>
              {profile?.preferredMoods
                ?.map((m) => MOOD_LABELS[m].label)
                .join(', ')}
              에 관심이 많으시네요. {'\n'}
              <Text style={{ color: '#60a5fa' }}>{recommendedCourse.title}</Text>
              코스는 어떤가요?
            </Text>
          </View>
        )}

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            {selectedMood
              ? `${MOOD_LABELS[selectedMood].icon} ${MOOD_LABELS[selectedMood].label} 코스`
              : `전체 코스 (${courses.length})`}
          </Text>
          <Text style={styles.regionText}>영등포구</Text>
        </View>

        {filteredCourses.map((course) => (
          <View key={course.id}>{renderCourse({ item: course })}</View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a' },
  header: { paddingHorizontal: 24, paddingTop: 16, paddingBottom: 4 },
  logo: { fontSize: 20, fontWeight: '700', color: '#60a5fa' },
  tagline: { fontSize: 12, color: '#64748b', marginTop: 2 },
  hero: { paddingHorizontal: 24, paddingTop: 16, paddingBottom: 12 },
  heroTitle: { fontSize: 22, fontWeight: '700', color: '#f1f5f9' },
  heroSub: { fontSize: 13, color: '#94a3b8', marginTop: 4 },
  moodRow: { paddingHorizontal: 24, gap: 8, paddingBottom: 16 },
  moodChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1e293b',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    gap: 4,
    borderWidth: 1,
    borderColor: '#334155',
  },
  moodChipActive: { backgroundColor: '#1e3a5f', borderColor: '#60a5fa' },
  moodIcon: { fontSize: 14 },
  moodLabel: { fontSize: 13, color: '#94a3b8', fontWeight: '500' },
  moodLabelActive: { color: '#60a5fa' },
  recommendBanner: {
    marginHorizontal: 24,
    backgroundColor: '#1e293b',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderLeftWidth: 3,
    borderLeftColor: '#f59e0b',
  },
  recommendTitle: { fontSize: 14, fontWeight: '600', color: '#fbbf24', marginBottom: 6 },
  recommendText: { fontSize: 13, lineHeight: 20, color: '#cbd5e1' },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: '#f1f5f9' },
  regionText: { fontSize: 12, color: '#64748b' },
  card: {
    width: CARD_WIDTH,
    height: 360,
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 20,
    backgroundColor: '#1e293b',
    marginHorizontal: 24,
  },
  cardImage: { width: '100%', height: '100%', position: 'absolute' },
  cardOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 20,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  cardBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginBottom: 8,
  },
  badgeText: { color: '#fff', fontSize: 12, fontWeight: '600' },
  docentBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 6,
  },
  docentIcon: { fontSize: 14 },
  docentName: { fontSize: 12, color: '#cbd5e1', fontWeight: '500' },
  cardTitle: { fontSize: 24, fontWeight: '700', color: '#fff' },
  cardSubtitle: { fontSize: 14, color: '#cbd5e1', marginTop: 2 },
  cardMeta: { flexDirection: 'row', gap: 12, marginTop: 6 },
  metaText: { fontSize: 12, color: '#94a3b8' },
  moodTags: { flexDirection: 'row', gap: 6, marginTop: 8, flexWrap: 'wrap' },
  moodTag: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  moodTagText: { fontSize: 11, color: '#e2e8f0' },
});
