import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, Image,
  StyleSheet, SafeAreaView, Alert, ScrollView, KeyboardAvoidingView, Platform,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import * as ImagePicker from 'expo-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { spots } from '../data/courses';
import { RootStackParamList, UserLog } from '../types';

type Nav = NativeStackNavigationProp<RootStackParamList, 'Mission'>;
type Route = RouteProp<RootStackParamList, 'Mission'>;
const LOGS_KEY = 'user_logs';

export default function MissionScreen() {
  const nav = useNavigation<Nav>();
  const route = useRoute<Route>();
  const { courseId, spotId } = route.params;
  const spot = spots.find((s) => s.id === spotId);

  const [missionDone, setMissionDone] = useState(false);
  const [answer, setAnswer] = useState('');
  const [photoUris, setPhotoUris] = useState<string[]>([]);

  if (!spot) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.errorText}>스팟을 찾을 수 없습니다.</Text>
      </SafeAreaView>
    );
  }

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.8,
      allowsMultipleSelection: false,
    });
    if (!result.canceled && result.assets[0]) {
      setPhotoUris((prev) => [...prev, result.assets[0].uri]);
    }
  };

  const takePhoto = async () => {
    const perm = await ImagePicker.requestCameraPermissionsAsync();
    if (!perm.granted) {
      Alert.alert('권한 필요', '카메라 권한이 필요합니다.');
      return;
    }
    const result = await ImagePicker.launchCameraAsync({ quality: 0.8 });
    if (!result.canceled && result.assets[0]) {
      setPhotoUris((prev) => [...prev, result.assets[0].uri]);
    }
  };

  const saveLog = async () => {
    const log: UserLog = {
      id: `${spotId}_${Date.now()}`,
      spotId,
      courseId,
      missionCompleted: missionDone,
      questionAnswer: answer,
      photoUris,
      visitedAt: new Date().toISOString(),
    };

    try {
      const existing = await AsyncStorage.getItem(LOGS_KEY);
      const logs: UserLog[] = existing ? JSON.parse(existing) : [];
      const filtered = logs.filter((l) => l.spotId !== spotId);
      filtered.push(log);
      await AsyncStorage.setItem(LOGS_KEY, JSON.stringify(filtered));

      Alert.alert('✅ 기록 저장 완료', '다음 장소로 이동합니다.', [
        {
          text: '확인',
          onPress: () => nav.navigate('CourseMap', { courseId }),
        },
      ]);
    } catch (e) {
      Alert.alert('오류', '저장에 실패했습니다.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity style={styles.backBtn} onPress={() => nav.goBack()}>
        <Text style={styles.backText}>← 뒤로</Text>
      </TouchableOpacity>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scroll}>
          <Text style={styles.sectionTitle}>🔍 관찰 미션</Text>
          <Text style={styles.missionText}>{spot.mission.description}</Text>
          <TouchableOpacity
            style={[styles.checkBtn, missionDone && styles.checkBtnDone]}
            onPress={() => setMissionDone(!missionDone)}
          >
            <Text style={styles.checkBtnText}>
              {missionDone ? '✅ 미션 완료!' : '☐ 미션 완료했다'}
            </Text>
          </TouchableOpacity>

          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>💭 생각 질문</Text>
          <Text style={styles.questionText}>{spot.question.text}</Text>
          <TextInput
            style={styles.input}
            placeholder="당신의 생각을 적어보세요..."
            placeholderTextColor="#64748b"
            multiline
            value={answer}
            onChangeText={setAnswer}
          />

          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>📷 사진 기록</Text>
          <View style={styles.photoRow}>
            {photoUris.map((uri, idx) => (
              <Image key={idx} source={{ uri }} style={styles.thumbnail} />
            ))}
          </View>
          <View style={styles.photoBtns}>
            <TouchableOpacity style={styles.photoBtn} onPress={takePhoto}>
              <Text style={styles.photoBtnText}>📸 촬영</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.photoBtn} onPress={pickImage}>
              <Text style={styles.photoBtnText}>🖼 갤러리</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.saveBtn} onPress={saveLog}>
          <Text style={styles.saveBtnText}>기록 저장하고 다음으로</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a' },
  backBtn: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8 },
  backText: { color: '#60a5fa', fontSize: 15 },
  scroll: { padding: 20, paddingBottom: 100 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#f1f5f9', marginBottom: 8 },
  missionText: { fontSize: 15, lineHeight: 23, color: '#e2e8f0', marginBottom: 12 },
  checkBtn: {
    borderWidth: 1.5,
    borderColor: '#2563eb',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  checkBtnDone: { backgroundColor: '#1e3a5f', borderColor: '#22c55e' },
  checkBtnText: { color: '#f1f5f9', fontSize: 15, fontWeight: '600' },
  divider: { height: 1, backgroundColor: '#334155', marginVertical: 20 },
  questionText: { fontSize: 17, lineHeight: 25, color: '#fbbf24', fontWeight: '600', marginBottom: 12 },
  input: {
    backgroundColor: '#1e293b',
    borderRadius: 10,
    padding: 14,
    color: '#f1f5f9',
    fontSize: 15,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  photoRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
  thumbnail: { width: 80, height: 80, borderRadius: 8, backgroundColor: '#1e293b' },
  photoBtns: { flexDirection: 'row', gap: 12 },
  photoBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#475569',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  photoBtnText: { color: '#94a3b8', fontSize: 14 },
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
  saveBtn: { backgroundColor: '#2563eb', borderRadius: 12, paddingVertical: 14, alignItems: 'center' },
  saveBtnText: { color: '#fff', fontSize: 15, fontWeight: '600' },
  errorText: { color: '#ef4444', textAlign: 'center', marginTop: 40, fontSize: 16 },
});
