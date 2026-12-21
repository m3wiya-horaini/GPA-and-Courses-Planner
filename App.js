import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import HomeScreen from './screens/HomeScreen';
import CoursesListScreen from './screens/CoursesListScreen';
import AddCourseScreen from './screens/AddCourseScreen';
import CourseDetailsScreen from './screens/CourseDetailsScreen';

const Stack = createStackNavigator();

export default function App() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCourses = async () => {
      const saved = await AsyncStorage.getItem('courses');
      setCourses(JSON.parse(saved || '[]'));
      setLoading(false);
    };
    loadCourses();
  }, []);

  const saveCourses = async (newCourses) => {
    setCourses(newCourses);
    await AsyncStorage.setItem('courses', JSON.stringify(newCourses));
  };

  const onAddCourse = (course) => saveCourses([...courses, course]);
  const onDeleteCourse = (id) => saveCourses(courses.filter((c) => c.id !== id));
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home">
          {(props) => <HomeScreen {...props} courses={courses} />}
        </Stack.Screen>
        <Stack.Screen name="CoursesList">
          {(props) => <CoursesListScreen {...props} courses={courses} loading={loading} />}
        </Stack.Screen>
        <Stack.Screen name="AddCourse">
          {(props) => <AddCourseScreen {...props} onAddCourse={onAddCourse} />}
        </Stack.Screen>
        <Stack.Screen name="CourseDetails">
          {(props) => <CourseDetailsScreen {...props} courses={courses} onDeleteCourse={onDeleteCourse} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}