import React, { useEffect, useRef, useState } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, TouchableOpacity,
  Dimensions, Alert,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import * as Location from 'expo-location';
import { spots, courses } from '../data/courses';
import { RootStackParamList, Spot } from '../types';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width, height } = Dimensions.get('window');
type Nav = NativeStackNavigationProp<RootStackParamList, 'CourseMap'>;
type Route = RouteProp<RootStackParamList, 'CourseMap'>;

const UNLOCKED_KEY = 'unlocked_spots';

export default function CourseMapScreen() {
  const nav = useNavigation<Nav>();
  const route = useRoute<Route>();
  const { courseId } = route.params;
  const course = courses.find((c) => c.id === courseId);
  const courseSpots = spots
    .filter((s) => s.courseId === courseId)
    .sort((a, b) => a.order - b.order);

  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [unlockedIds, setUnlockedIds] = useState<string[]>([]);
  const [currentSpotIndex, setCurrentSpotIndex] = useState(0);
  const mapRef = useRef<MapView>(null);

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('권한 필요', '위치 권한이 필요합니다.');
        return;
      }
      const loc = await Location.getCurrentPositionAsync({});
      setLocation(loc);

      const stored = await AsyncStorage.getItem(`${UNLOCKED_KEY}_${courseId}`);
      if (stored) setUnlockedIds(JSON.parse(stored));

      Location.watchPositionAsync({ distanceInterval: 10, timeInterval: 5000 }, (newLoc) => {
        setLocation(newLoc);
      });
    })();
  }, []);

  useEffect(() => {
    if (!location) return;
    let nextIdx = 0;
    for (let i = 0; i < courseSpots.length; i++) {
      const spot = courseSpots[i];
      if (!unlockedIds.includes(spot.id)) {
        nextIdx = i;
        break;
      }
      nextIdx = i + 1;
    }
    setCurrentSpotIndex(Math.min(nextIdx, courseSpots.length - 1));
  }, [location, unlockedIds]);

  useEffect(() => {
    if (!location || unlockedIds.length === courseSpots.length) return;
    const currentSpot = courseSpots[currentSpotIndex];
    if (!currentSpot) return;

    const dist = getDistance(
      location.coords.latitude,
      location.coords.longitude,
      currentSpot.latitude,
      currentSpot.longitude,
    );

    if (dist <= currentSpot.geofenceRadius && !unlockedIds.includes(currentSpot.id)) {
      const newUnlocked = [...unlockedIds, currentSpot.id];
      setUnlockedIds(newUnlocked);
      AsyncStorage.setItem(`${UNLOCKED_KEY}_${courseId}`, JSON.stringify(newUnlocked));

      Alert.alert(
        '🔓 이야기가 해금되었습니다',
        `'${currentSpot.title}'에 도착했습니다.`,
        [
          {
            text: '이야기 보기',
            onPress: () =>
              nav.navigate('StoryCard', {
                courseId,
                spotId: currentSpot.id,
                spotOrder: currentSpot.order,
              }),
          },
          { text: '나중에', style: 'cancel' },
        ],
      );
    }
  }, [location, currentSpotIndex]);

  const handleManualUnlock = () => {
    const spot = courseSpots[currentSpotIndex];
    if (!spot || unlockedIds.includes(spot.id)) return;
    const newUnlocked = [...unlockedIds, spot.id];
    setUnlockedIds(newUnlocked);
    AsyncStorage.setItem(`${UNLOCKED_KEY}_${courseId}`, JSON.stringify(newUnlocked));
    nav.navigate('StoryCard', { courseId, spotId: spot.id, spotOrder: spot.order });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => nav.goBack()}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>{course?.title}</Text>
          <Text style={styles.progress}>
            {unlockedIds.length} / {courseSpots.length} 개 장소 방문
          </Text>
        </View>
      </View>

      <MapView
        ref={mapRef}
        style={styles.map}
        initialRegion={{
          latitude: courseSpots[0]?.latitude || 37.517,
          longitude: courseSpots[0]?.longitude || 126.895,
          latitudeDelta: 0.02,
          longitudeDelta: 0.02,
        }}
        showsUserLocation
        followsUserLocation
      >
        {courseSpots.map((spot, idx) => (
          <Marker
            key={spot.id}
            coordinate={{ latitude: spot.latitude, longitude: spot.longitude }}
            title={spot.title}
            description={unlockedIds.includes(spot.id) ? '✅ 방문 완료' : '🔒 방문 전'}
            pinColor={unlockedIds.includes(spot.id) ? '#22c55e' : idx === currentSpotIndex ? '#f59e0b' : '#64748b'}
          />
        ))}
      </MapView>

      <View style={styles.bottomCard}>
        <View style={styles.spotInfo}>
          <Text style={styles.spotLabel}>
            {unlockedIds.length >= courseSpots.length
              ? '🎉 모든 장소를 방문했습니다'
              : `다음 장소: ${courseSpots[currentSpotIndex]?.title || ''}`}
          </Text>
          <Text style={styles.spotAddress}>
            {unlockedIds.length < courseSpots.length && courseSpots[currentSpotIndex]?.address}
          </Text>
        </View>
        {unlockedIds.length >= courseSpots.length ? (
          <TouchableOpacity
            style={styles.completeBtn}
            onPress={() => nav.navigate('CourseComplete', { courseId })}
          >
            <Text style={styles.completeBtnText}>여행 완료하기</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.unlockBtn} onPress={handleManualUnlock}>
            <Text style={styles.unlockBtnText}>직접 해금하기</Text>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
}

function getDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371000;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#1e293b',
    gap: 12,
  },
  back: { fontSize: 24, color: '#60a5fa' },
  title: { fontSize: 18, fontWeight: '700', color: '#f1f5f9' },
  progress: { fontSize: 12, color: '#94a3b8', marginTop: 2 },
  map: { flex: 1 },
  bottomCard: {
    backgroundColor: '#1e293b',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    paddingBottom: 32,
  },
  spotInfo: { marginBottom: 12 },
  spotLabel: { fontSize: 15, fontWeight: '600', color: '#f1f5f9' },
  spotAddress: { fontSize: 12, color: '#64748b', marginTop: 4 },
  unlockBtn: {
    backgroundColor: '#2563eb',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  unlockBtnText: { color: '#fff', fontSize: 15, fontWeight: '600' },
  completeBtn: {
    backgroundColor: '#16a34a',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  completeBtnText: { color: '#fff', fontSize: 15, fontWeight: '600' },
});
