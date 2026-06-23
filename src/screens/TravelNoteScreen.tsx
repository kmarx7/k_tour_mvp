import React, { useEffect, useState } from 'react';
import {
  View, Text, Image, StyleSheet, SafeAreaView,
  TouchableOpacity, ScrollView, FlatList, Dimensions,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { spots, courses } from '../data/courses';
import { RootStackParamList, UserLog, TravelNote } from '../types';

const { width } = Dimensions.get('window');
type Nav = NativeStackNavigationProp<RootStackParamList, 'TravelNote'>;
type Route = RouteProp<RootStackParamList, 'TravelNote'>;
const LOGS_KEY = 'user_logs';

export default function TravelNoteScreen() {
  const nav = useNavigation<Nav>();
  const route = useRoute<Route>();
  const { courseId } = route.params;
  const course = courses.find((c) => c.id === courseId);
  const courseSpots = spots.filter((s) => s.courseId === courseId);

  const [logs, setLogs] = useState<UserLog[]>([]);

  useEffect(() => {
    (async () => {
      const stored = await AsyncStorage.getItem(LOGS_KEY);
      if (stored) {
        const all: UserLog[] = JSON.parse(stored);
        setLogs(all.filter((l) => l.courseId === courseId));
      }
    })();
  }, []);

  const summary = logs
    .filter((l) => l.questionAnswer)
    .map((l) => {
      const spot = courseSpots.find((s) => s.id === l.spotId);
      return `"${spot?.title || ''}"에서의 질문: "${spot?.question.text}"\n내 답변: "${l.questionAnswer}"`;
    })
    .join('\n\n');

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
          <Text style={styles.summaryTitle}>오늘의 기록</Text>
          <Text style={styles.summaryText}>
            오늘 나는 {course?.title}을(를) 걸었다.{'\n'}
            총 {courseSpots.length}개의 장소를 방문했고,{'\n'}
            {logs.filter((l) => l.missionCompleted).length}개의 미션을 완료했으며,{'\n'}
            {logs.filter((l) => l.photoUris.length > 0).length}장의 사진을 남겼다.{'\n'}
            {logs.filter((l) => l.questionAnswer).length}개의 질문에 답했다.
          </Text>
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
