import React from 'react';
import {
  View, Text, Image, StyleSheet, SafeAreaView,
  TouchableOpacity, ScrollView, Dimensions,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { spots } from '../data/courses';
import { RootStackParamList } from '../types';

const { width } = Dimensions.get('window');
type Nav = NativeStackNavigationProp<RootStackParamList, 'StoryCard'>;
type Route = RouteProp<RootStackParamList, 'StoryCard'>;

export default function StoryCardScreen() {
  const nav = useNavigation<Nav>();
  const route = useRoute<Route>();
  const { courseId, spotId } = route.params;
  const spot = spots.find((s) => s.id === spotId);

  if (!spot) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.errorText}>스팟을 찾을 수 없습니다.</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity style={styles.closeBtn} onPress={() => nav.goBack()}>
        <Text style={styles.closeText}>✕</Text>
      </TouchableOpacity>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Image source={{ uri: spot.storyCard.imageUrl }} style={styles.image} />
        <View style={styles.body}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>
              {spot.courseId === 'course-a' ? '문래창작촌' : '영등포 근현대사'}
            </Text>
            <Text style={styles.badgeText}>  ·  {spot.order}번째 장소</Text>
          </View>
          <Text style={styles.title}>{spot.storyCard.title}</Text>
          <Text style={styles.spotName}>{spot.title}</Text>
          <View style={styles.divider} />
          <Text style={styles.bodyText}>{spot.storyCard.body}</Text>
          <View style={styles.divider} />
          <Text style={styles.addressLabel}>📌 {spot.address}</Text>
        </View>
      </ScrollView>
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.missionBtn}
          onPress={() =>
            nav.navigate('Mission', {
              courseId,
              spotId,
              spotOrder: spot.order,
            })
          }
        >
          <Text style={styles.missionBtnText}>관찰 미션 시작하기 →</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a' },
  closeBtn: {
    position: 'absolute',
    top: 60,
    right: 20,
    zIndex: 10,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeText: { color: '#fff', fontSize: 16 },
  scroll: { paddingBottom: 100 },
  image: { width, height: width * 0.7 },
  body: { padding: 24 },
  badge: { flexDirection: 'row', marginBottom: 12 },
  badgeText: { fontSize: 12, color: '#60a5fa', fontWeight: '600' },
  title: { fontSize: 22, fontWeight: '700', color: '#f1f5f9' },
  spotName: { fontSize: 14, color: '#94a3b8', marginTop: 4 },
  divider: { height: 1, backgroundColor: '#334155', marginVertical: 16 },
  bodyText: { fontSize: 15, lineHeight: 24, color: '#e2e8f0' },
  addressLabel: { fontSize: 13, color: '#64748b' },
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
  },
  missionBtn: {
    backgroundColor: '#2563eb',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  missionBtnText: { color: '#fff', fontSize: 15, fontWeight: '600' },
  errorText: { color: '#ef4444', textAlign: 'center', marginTop: 40, fontSize: 16 },
});
