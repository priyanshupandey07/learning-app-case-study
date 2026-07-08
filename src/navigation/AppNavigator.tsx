import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { RootStackParamList } from './types';
import { WelcomeScreen } from '../screens/WelcomeScreen';
import { CourseListScreen } from '../screens/CourseListScreen';
import { LessonListScreen } from '../screens/LessonListScreen';
import { LessonDetailScreen } from '../screens/LessonDetailScreen';
import { colors } from '../theme';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Welcome"
        screenOptions={{
          headerTintColor: colors.primary,
          headerTitleStyle: { color: colors.text },
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen
          name="Welcome"
          component={WelcomeScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="CourseList"
          component={CourseListScreen}
          options={{ title: 'Courses' }}
        />
        <Stack.Screen
          name="LessonList"
          component={LessonListScreen}
          options={({ route }) => ({ title: route.params.courseTitle })}
        />
        <Stack.Screen
          name="LessonDetail"
          component={LessonDetailScreen}
          options={{ title: 'Lesson' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
