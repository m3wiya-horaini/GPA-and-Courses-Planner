import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';

import HomeScreen from './screens/HomeScreen';
import CoursesListScreen from './screens/CoursesListScreen';
import AddCourseScreen from './screens/AddCourseScreen';
import CourseDetailsScreen from './screens/CourseDetailsScreen';
import ThemeToggle from './components/ThemeToggle';
import { lightTheme, darkTheme } from './theme';

const Stack = createStackNavigator();

export default function App() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isDark, setIsDark] = useState(false);
  const theme = isDark ? darkTheme : lightTheme;

  useEffect(() => {
    const loadCourses = async () => {
      const saved = await AsyncStorage.getItem('courses');
      setCourses(JSON.parse(saved || '[]'));
      setLoading(false);
    };
    loadCourses();
  }, []);

  useEffect(() => {
    const loadTheme = async () => {
      const saved = await AsyncStorage.getItem('theme');
      setIsDark(saved === 'dark');
    };
    loadTheme().catch((error) => console.warn('Could not load theme', error));
  }, []);

  const toggleTheme = async () => {
    const newIsDark = !isDark;
    setIsDark(newIsDark);
    await AsyncStorage.setItem('theme', newIsDark ? 'dark' : 'light');
  };

  const saveCourses = async (newCourses) => {
    setCourses(newCourses);
    await AsyncStorage.setItem('courses', JSON.stringify(newCourses));
  };

  const onAddCourse = (course) => saveCourses([...courses, course]);
  const onDeleteCourse = (id) => saveCourses(courses.filter((c) => c.id !== id));

    return (
    <NavigationContainer>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: theme.card },
          headerTintColor: theme.text,
          headerRight: () => <ThemeToggle isDark={isDark} theme={theme} onToggle={toggleTheme} />
        }}
      >
        <Stack.Screen name="Home" options={{ title: 'الرئيسية' }}>
          {(props) => <HomeScreen {...props} theme={theme} courses={courses} />}
        </Stack.Screen>
        <Stack.Screen name="CoursesList" options={{ title: 'المساقات' }}>
          {(props) => <CoursesListScreen {...props} theme={theme} courses={courses} loading={loading} />}
        </Stack.Screen>
        <Stack.Screen name="AddCourse" options={{ title: 'إضافة مساق' }}>
          {(props) => <AddCourseScreen {...props} theme={theme} onAddCourse={onAddCourse} />}
        </Stack.Screen>
        <Stack.Screen name="CourseDetails" options={{ title: 'تفاصيل المساق' }}>
          {(props) => <CourseDetailsScreen {...props} theme={theme} courses={courses} onDeleteCourse={onDeleteCourse} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}