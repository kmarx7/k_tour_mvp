import React, { useEffect, useState } from 'react';
import {
  View, Text, Image, StyleSheet, SafeAreaView,
  TouchableOpacity, ScrollView, Dimensions,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { spots, courses } from '../data/courses';
import { RootStackParamList, UserLog, Mood } from '../types';

const { width } = Dimensions.get('window');
type Nav = NativeStackNavigationProp<RootStackParamList, 'TravelNote'>;
type Route = RouteProp<RootStackParamList, 'TravelNote'>;
const LOGS_KEY = 'user_logs';
const PROFILE_KEY = 'user_profile';

const MOOD_LABELS: Record<Mood, { label: string; icon: string }> = {
  calm: { label: '조용히 걷기', icon: '🌿' },
  thoughtful: { label: '생각이 많을 때', icon: '🤔' },
  energetic: { label: '활기차게', icon: '⚡' },
  curious: { label: '호기심 가득', icon: '🔍' },
  photo: { label: '사진 찍기 좋은', icon: '📷' },
};

function generateSummary(
  courseTitle: string,
  spotsList: { id: string; storyCard: { title: string } }[],
  logs: UserLog[],
  moodLabels: string[],
): string {
  const visitedCount = spotsList.length;
  const missionCount = logs.filter((l) => l.missionCompleted).length;
  const photoCount = logs.reduce((sum, l) => sum + l.photoUris.length, 0);
  const answerCount = logs.filter((l) => l.questionAnswer).length;
  const topSpots = spotsList.slice(0, 3).map((s) => s.storyCard.title);

  const parts = [
    `오늘 나는 ${courseTitle}을(를) 걸었다.`,
    `총 ${visitedCount}개의 장소를 방문했고, 그중 ${missionCount}개의 미션을 완료했다.`,
    `${photoCount}장의 사진을 남겼고, ${answerCount}개의 질문에 답했다.`,
    ``,
    `이 코스는 ${moodLabels.join(', ')} 경험을 제공했다.`,
    `특히 ${topSpots.map((t) => `'${t}'`).join(', ')} 이야기가 인상적이었다.`,
    `각 장소에서 마주한 질문들은 단순한 정보를 넘어,`,
    `이 도시의 기억과 나의 생각을 연결해주었다.`,
    ``,
    answerCount > 0
      ? `${answerCount}개의 답변을 남겼다. 이 기록들은 나만의 여행 아카이브가 되어간다.`
      : '다음 여행에서는 질문에 답변을 남겨보는 것은 어떨까?',
  ];

  return parts.join('\n');
}

export default function TravelNoteScreen() {
  const nav = useNavigation<Nav>();
  const route = useRoute<Route>();
  const { courseId } = route.params;
  const course = courses.find((c) => c.id === courseId);
  const courseSpots = spots.filter((s) => s.courseId === courseId);

  const [logs, setLogs] = useState<UserLog[]>([]);
  const [allLogs, setAllLogs] = useState<UserLog[]>([]);

  useEffect(() => {
    (async () => {
      const stored = await AsyncStorage.getItem(LOGS_KEY);
      if (stored) {
        const all: UserLog[] = JSON.parse(stored);
        setAllLogs(all);
        setLogs(all.filter((l) => l.courseId === courseId));
      }
    })();
  }, []);

  useEffect(() => {
    if (logs.length === 0) return;
    (async () => {
      const existing = await AsyncStorage.getItem(PROFILE_KEY);
      const profile = existing ? JSON.parse(existing) : { completedCourseIds: [], totalVisits: 0, preferredMoods: [], lastVisitDate: null };
      if (!profile.completedCourseIds.includes(courseId)) {
        profile.completedCourseIds.push(courseId);
      }
      profile.totalVisits += 1;
      profile.lastVisitDate = new Date().toISOString();
      if (course?.moods) {
        const currentPrefs = new Set(profile.preferredMoods);
        course.moods.forEach((m: Mood) => currentPrefs.add(m));
        profile.preferredMoods = Array.from(currentPrefs);
      }
      await AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    })();
  }, [logs]);

  const summary = logs
    .filter((l) => l.questionAnswer)
    .map((l) => {
      const spot = courseSpots.find((s) => s.id === l.spotId);
      return `"${spot?.title || ''}"에서의 질문: "${spot?.question.text}"\n내 답변: "${l.questionAnswer}"`;
    })
    .join('\n\n');

  const moodLabels = course?.moods.map((m) => MOOD_LABELS[m]?.label || m) || [];
  const aiSummary = generateSummary(course?.title || '', courseSpots, logs, moodLabels);
  const completedCount = allLogs.reduce((acc, l) => {
    if (!acc.includes(l.courseId)) acc.push(l.courseId);
    return acc;
  }, [] as string[]).length;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => nav.goBack()}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>내 여행 노트</Text>
        <View style={{ width: 30 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.noteHeader}>
          <Text style={styles.noteTitle}>{course?.title}</Text>
          <Text style={styles.noteDate}>
            {new Date().toLocaleDateString('ko-KR', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </Text>
        </View>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>AI 요약 여행 노트</Text>
          <Text style={styles.summaryText}>{aiSummary}</Text>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Text style={styles.statNum}>{completedCount}</Text>
            <Text style={styles.statLabel}>완료한 코스</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statNum}>{logs.length}</Text>
            <Text style={styles.statLabel}>기록한 장소</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statNum}>{logs.filter((l) => l.questionAnswer).length}</Text>
            <Text style={styles.statLabel}>답변한 질문</Text>
          </View>
        </View>

        {summary ? (
          <View style={styles.answersSection}>
            <Text style={styles.sectionTitle}>💭 내가 남긴 답변</Text>
            <Text style={styles.answersText}>{summary}</Text>
          </View>
        ) : null}

        <Text style={styles.sectionTitle}>📸 사진 갤러리</Text>
        {logs.filter((l) => l.photoUris.length > 0).length > 0 ? (
          <View style={styles.galleryGrid}>
            {logs.map((log) =>
              log.photoUris.map((uri, idx) => (
                <Image key={`${log.spotId}_${idx}`} source={{ uri }} style={styles.galleryImage} />
              )),
            )}
          </View>
        ) : (
          <Text style={styles.emptyText}>저장된 사진이 없습니다.</Text>
        )}

        <Text style={styles.sectionTitle}>📍 방문한 장소</Text>
        {courseSpots.map((spot) => {
          const log = logs.find((l) => l.spotId === spot.id);
          return (
            <View key={spot.id} style={styles.spotRow}>
              <View style={styles.spotDot} />
              <View style={{ flex: 1 }}>
                <Text style={styles.spotName}>{spot.title}</Text>
                <Text style={styles.spotStatus}>
                  {log ? `✅ 방문 · ${new Date(log.visitedAt).toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })}` : '❌ 미방문'}
                </Text>
              </View>
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#1e293b',
  },
  back: { fontSize: 24, color: '#60a5fa' },
  headerTitle: { fontSize: 16, fontWeight: '600', color: '#f1f5f9' },
  scroll: { padding: 20, paddingBottom: 40 },
  noteHeader: { marginBottom: 20 },
  noteTitle: { fontSize: 24, fontWeight: '700', color: '#f1f5f9' },
  noteDate: { fontSize: 13, color: '#64748b', marginTop: 4 },
  summaryCard: {
    backgroundColor: '#1e293b',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderLeftWidth: 3,
    borderLeftColor: '#60a5fa',
  },
  summaryTitle: { fontSize: 15, fontWeight: '600', color: '#f1f5f9', marginBottom: 8 },
  summaryText: { fontSize: 14, lineHeight: 22, color: '#cbd5e1' },
  statsRow: { flexDirection: 'row', justifyContent: 'space-around', backgroundColor: '#1e293b', borderRadius: 16, padding: 16, marginBottom: 20 },
  stat: { alignItems: 'center' },
  statNum: { fontSize: 20, fontWeight: '700', color: '#60a5fa' },
  statLabel: { fontSize: 11, color: '#64748b', marginTop: 4 },
  answersSection: { marginBottom: 20 },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: '#f1f5f9', marginBottom: 12, marginTop: 8 },
  answersText: { fontSize: 14, lineHeight: 22, color: '#cbd5e1', backgroundColor: '#1e293b', borderRadius: 12, padding: 16 },
  galleryGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 20 },
  galleryImage: { width: (width - 56) / 3, height: (width - 56) / 3, borderRadius: 8, backgroundColor: '#1e293b' },
  emptyText: { color: '#64748b', fontSize: 14, marginBottom: 20 },
  spotRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12 },
  spotDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#2563eb' },
  spotName: { fontSize: 14, fontWeight: '500', color: '#f1f5f9' },
  spotStatus: { fontSize: 12, color: '#64748b', marginTop: 2 },
});
