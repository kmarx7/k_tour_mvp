import React from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { courses, spots } from '../data/courses';
import { RootStackParamList } from '../types';

type Nav = NativeStackNavigationProp<RootStackParamList, 'CourseComplete'>;
type Route = RouteProp<RootStackParamList, 'CourseComplete'>;

export default function CourseCompleteScreen() {
  const nav = useNavigation<Nav>();
  const route = useRoute<Route>();
  const { courseId } = route.params;
  const course = courses.find((c) => c.id === courseId);
  const courseSpots = spots.filter((s) => s.courseId === courseId);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.heroSection}>
          <Text style={styles.emoji}>🎉</Text>
          <Text style={styles.title}>여행 완료!</Text>
          <Text style={styles.subtitle}>
            '{course?.title}' 코스를 모두 걸었습니다.
          </Text>
        </View>

        <View style={styles.statsCard}>
          <Text style={styles.statsTitle}>오늘의 여행 기록</Text>
          <View style={styles.statsRow}>
            <View style={styles.stat}>
              <Text style={styles.statNum}>{courseSpots.length}</Text>
              <Text style={styles.statLabel}>방문 장소</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statNum}>{course?.estimatedTime}</Text>
              <Text style={styles.statLabel}>소요 시간(분)</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statNum}>{course?.difficulty === 'easy' ? '초급' : '중급'}</Text>
              <Text style={styles.statLabel}>난이도</Text>
            </View>
          </View>
        </View>

        {course?.docent && (
          <View style={styles.docentCard}>
            <Text style={styles.docentAvatar}>{course.docent.avatar}</Text>
            <Text style={styles.docentName}>{course.docent.name}의 마지막 인사</Text>
            <Text style={styles.docentMsg}>
              "{course.title} 코스를 함께 걸어주어 고맙네. {courseSpots.length}개의 장소에서 만난 이야기들이 당신의 기억에 오래 남기를 바라네."
            </Text>
          </View>
        )}

        <View style={styles.notePreview}>
          <Text style={styles.noteTitle}>📖 AI 요약 여행 노트</Text>
          <View style={styles.noteCard}>
            <Text style={styles.noteText}>
              오늘 나는 {course?.title}을(를) 걸었다.{'\n'}
              {courseSpots.length}개의 장소를 방문하고, 각 장소의 숨은 이야기를 발견했다.{'\n\n'}
              이 코스는 {course?.moods.map((m) => {
                const labels: Record<string, string> = { calm: '조용한', thoughtful: '생각을 주는', energetic: '활기찬', curious: '호기심을 자극하는', photo: '사진 찍기 좋은' };
                return labels[m] || m;
              }).join(', ')} 경험을 제공했다.{'\n\n'}
              특히 {courseSpots.map((s) => `'${s.storyCard.title}'`).slice(0, 3).join(', ')} 이야기가 인상적이었다.{'\n'}
              이곳의 기억은 오래도록 남을 것이다.
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.noteBtn}
          onPress={() => nav.navigate('TravelNote', { courseId })}
        >
          <Text style={styles.noteBtnText}>내 여행 노트 보기</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.homeBtn}
          onPress={() => nav.navigate('Home')}
        >
          <Text style={styles.homeBtnText}>다른 코스 탐험하기</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a' },
  scroll: { padding: 24, paddingBottom: 120 },
  heroSection: { alignItems: 'center', paddingVertical: 32 },
  emoji: { fontSize: 64, marginBottom: 12 },
  title: { fontSize: 28, fontWeight: '700', color: '#f1f5f9' },
  subtitle: { fontSize: 14, color: '#94a3b8', marginTop: 8 },
  statsCard: {
    backgroundColor: '#1e293b',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  statsTitle: { fontSize: 16, fontWeight: '600', color: '#f1f5f9', marginBottom: 16 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-around' },
  stat: { alignItems: 'center' },
  statNum: { fontSize: 24, fontWeight: '700', color: '#60a5fa' },
  statLabel: { fontSize: 12, color: '#64748b', marginTop: 4 },
  docentCard: {
    backgroundColor: '#1e293b',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#334155',
  },
  docentAvatar: { fontSize: 40, marginBottom: 8 },
  docentName: { fontSize: 14, fontWeight: '600', color: '#f1f5f9', marginBottom: 8 },
  docentMsg: { fontSize: 13, lineHeight: 20, color: '#94a3b8', textAlign: 'center', fontStyle: 'italic' },
  notePreview: { marginBottom: 20 },
  noteTitle: { fontSize: 16, fontWeight: '600', color: '#f1f5f9', marginBottom: 12 },
  noteCard: {
    backgroundColor: '#1e293b',
    borderRadius: 16,
    padding: 20,
    borderLeftWidth: 3,
    borderLeftColor: '#60a5fa',
  },
  noteText: { fontSize: 14, lineHeight: 22, color: '#cbd5e1' },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    paddingBottom: 32,
    backgroundColor: '#0f172a',
    borderTopWidth: 1,
    borderTopColor: '#334155',
    gap: 10,
  },
  noteBtn: {
    backgroundColor: '#2563eb',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  noteBtnText: { color: '#fff', fontSize: 15, fontWeight: '600' },
  homeBtn: {
    borderWidth: 1,
    borderColor: '#475569',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  homeBtnText: { color: '#94a3b8', fontSize: 15, fontWeight: '600' },
});
