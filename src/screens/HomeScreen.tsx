import React, { useEffect, useState } from 'react';
import {
  View, Text, FlatList, TouchableOpacity, Image,
  StyleSheet, SafeAreaView, Dimensions, StatusBar,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import { courses } from '../data/courses';
import { RootStackParamList, Course } from '../types';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width - 48;

type Nav = NativeStackNavigationProp<RootStackParamList, 'Home'>;

export default function HomeScreen() {
  const nav = useNavigation<Nav>();

  const renderCourse = ({ item }: { item: Course }) => (
    <TouchableOpacity
      activeOpacity={0.9}
      style={styles.card}
      onPress={() => nav.navigate('CourseMap', { courseId: item.id })}
    >
      <Image source={{ uri: item.coverImage }} style={styles.cardImage} />
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.85)']}
        style={styles.cardGradient}
      >
        <View style={styles.cardBadge}>
          <Text style={styles.badgeText}>{item.difficulty === 'easy' ? '초급' : '중급'}</Text>
        </View>
        <Text style={styles.cardTitle}>{item.title}</Text>
        <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
        <View style={styles.cardMeta}>
          <Text style={styles.metaText}>⏱ {item.estimatedTime}분</Text>
          <Text style={styles.metaText}>📍 {item.spotCount}개 장소</Text>
          <Text style={styles.metaText}>📌 {item.region}</Text>
        </View>
        <Text style={styles.cardDesc}>{item.description}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}>
        <Text style={styles.logo}>로컬 AI 도슨트</Text>
        <Text style={styles.tagline}>걸어야 열리는 이야기</Text>
      </View>
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>오늘은 어디를 걸을까요?</Text>
        <Text style={styles.heroSub}>영등포의 숨은 이야기를 찾아 떠나보세요</Text>
      </View>
      <FlatList
        data={courses}
        keyExtractor={(item) => item.id}
        renderItem={renderCourse}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a' },
  header: { paddingHorizontal: 24, paddingTop: 16, paddingBottom: 8 },
  logo: { fontSize: 20, fontWeight: '700', color: '#60a5fa' },
  tagline: { fontSize: 12, color: '#64748b', marginTop: 2 },
  hero: { paddingHorizontal: 24, paddingVertical: 20 },
  heroTitle: { fontSize: 26, fontWeight: '700', color: '#f1f5f9' },
  heroSub: { fontSize: 14, color: '#94a3b8', marginTop: 6 },
  list: { paddingHorizontal: 24, paddingBottom: 32 },
  card: {
    width: CARD_WIDTH,
    height: 340,
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 20,
    backgroundColor: '#1e293b',
  },
  cardImage: { width: '100%', height: '100%', position: 'absolute' },
  cardGradient: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 20,
  },
  cardBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginBottom: 10,
  },
  badgeText: { color: '#fff', fontSize: 12, fontWeight: '600' },
  cardTitle: { fontSize: 24, fontWeight: '700', color: '#fff' },
  cardSubtitle: { fontSize: 14, color: '#cbd5e1', marginTop: 2 },
  cardMeta: { flexDirection: 'row', gap: 12, marginTop: 8 },
  metaText: { fontSize: 12, color: '#94a3b8' },
  cardDesc: { fontSize: 13, color: '#cbd5e1', marginTop: 8, lineHeight: 18 },
});
