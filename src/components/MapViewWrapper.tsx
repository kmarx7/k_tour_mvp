import React from 'react';
import { Platform, View, Text, StyleSheet } from 'react-native';

type MapViewWrapperProps = {
  spots: Array<{
    id: string;
    title: string;
    latitude: number;
    longitude: number;
    unlocked: boolean;
    isNext: boolean;
  }>;
  currentLocation?: { latitude: number; longitude: number } | null;
};

export default function MapViewWrapper({ spots, currentLocation }: MapViewWrapperProps) {
  if (Platform.OS === 'web') {
    return (
      <View style={styles.webContainer}>
        <View style={styles.webHeader}>
          <Text style={styles.webTitle}>📍 장소 지도</Text>
          <Text style={styles.webSub}>
            {currentLocation
              ? `현재 위치: ${currentLocation.latitude.toFixed(4)}, ${currentLocation.longitude.toFixed(4)}`
              : '위치를 불러오는 중...'}
          </Text>
        </View>
        <View style={styles.spotsList}>
          {spots.map((spot) => (
            <View key={spot.id} style={[styles.spotItem, spot.unlocked && styles.spotDone]}>
              <Text style={styles.spotIcon}>{spot.unlocked ? '✅' : spot.isNext ? '📍' : '🔒'}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.spotTitle}>{spot.title}</Text>
                <Text style={styles.spotCoord}>
                  {spot.latitude.toFixed(4)}, {spot.longitude.toFixed(4)}
                </Text>
              </View>
              {spot.isNext && !spot.unlocked && (
                <Text style={styles.nextBadge}>NEXT</Text>
              )}
            </View>
          ))}
        </View>
        <Text style={styles.webHint}>📱 모바일 앱에서 지도와 GPS 자동 해금을 사용할 수 있습니다</Text>
      </View>
    );
  }

  const MapView = require('react-native-maps').default;
  const Marker = require('react-native-maps').Marker;

  return (
    <MapView
      style={{ flex: 1 }}
      initialRegion={{
        latitude: spots[0]?.latitude || 37.517,
        longitude: spots[0]?.longitude || 126.895,
        latitudeDelta: 0.02,
        longitudeDelta: 0.02,
      }}
      showsUserLocation
      followsUserLocation
    >
      {spots.map((spot) => (
        <Marker
          key={spot.id}
          coordinate={{ latitude: spot.latitude, longitude: spot.longitude }}
          title={spot.title}
          description={spot.unlocked ? '✅ 방문 완료' : spot.isNext ? '📍 다음 장소' : '🔒 방문 전'}
          pinColor={spot.unlocked ? '#22c55e' : spot.isNext ? '#f59e0b' : '#64748b'}
        />
      ))}
    </MapView>
  );
}

const styles = StyleSheet.create({
  webContainer: { flex: 1, backgroundColor: '#1e293b', padding: 16 },
  webHeader: { marginBottom: 16 },
  webTitle: { fontSize: 18, fontWeight: '700', color: '#f1f5f9' },
  webSub: { fontSize: 12, color: '#94a3b8', marginTop: 4 },
  spotsList: { gap: 8 },
  spotItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0f172a',
    borderRadius: 10,
    padding: 12,
    gap: 10,
    borderWidth: 1,
    borderColor: '#334155',
  },
  spotDone: { borderColor: '#22c55e', opacity: 0.8 },
  spotIcon: { fontSize: 20 },
  spotTitle: { fontSize: 14, fontWeight: '600', color: '#f1f5f9' },
  spotCoord: { fontSize: 11, color: '#64748b', marginTop: 2 },
  nextBadge: {
    fontSize: 10,
    fontWeight: '700',
    color: '#f59e0b',
    backgroundColor: 'rgba(245,158,11,0.15)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  webHint: {
    fontSize: 12,
    color: '#64748b',
    textAlign: 'center',
    marginTop: 16,
    fontStyle: 'italic',
  },
});
