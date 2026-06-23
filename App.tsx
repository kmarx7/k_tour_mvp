import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import HomeScreen from './src/screens/HomeScreen';
import CourseMapScreen from './src/screens/CourseMapScreen';
import StoryCardScreen from './src/screens/StoryCardScreen';
import MissionScreen from './src/screens/MissionScreen';
import CourseCompleteScreen from './src/screens/CourseCompleteScreen';
import TravelNoteScreen from './src/screens/TravelNoteScreen';
import { RootStackParamList } from './src/types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: '#0f172a' },
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="CourseMap" component={CourseMapScreen} />
        <Stack.Screen name="StoryCard" component={StoryCardScreen} />
        <Stack.Screen name="Mission" component={MissionScreen} />
        <Stack.Screen name="CourseComplete" component={CourseCompleteScreen} />
        <Stack.Screen name="TravelNote" component={TravelNoteScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
