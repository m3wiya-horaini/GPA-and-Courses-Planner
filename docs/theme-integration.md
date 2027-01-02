# ربط الثيم في App.js (لمعاوية)

> **الحالة (2027-01-02):** تم. معاوية أضاف التعديل إلى `App.js`، ولا حاجة لتطبيقه مرة أخرى.

`App.js` عند معاوية، لذلك لم يُعدَّل في هذا الفرع. هذا هو التعديل المطلوب لتشغيل زر Dark / Light في الهيدر وحفظ الاختيار في AsyncStorage تحت المفتاح `theme`:

```diff
--- a/App.js
+++ b/App.js
@@ -7,12 +7,16 @@
 import CoursesListScreen from './screens/CoursesListScreen';
 import AddCourseScreen from './screens/AddCourseScreen';
 import CourseDetailsScreen from './screens/CourseDetailsScreen';
+import ThemeToggle from './components/ThemeToggle';
+import { lightTheme, darkTheme } from './theme';
 
 const Stack = createStackNavigator();
 
 export default function App() {
   const [courses, setCourses] = useState([]);
   const [loading, setLoading] = useState(true);
+  const [isDark, setIsDark] = useState(false);
+  const theme = isDark ? darkTheme : lightTheme;
 
   useEffect(() => {
     const loadCourses = async () => {
@@ -23,6 +27,20 @@
     loadCourses();
   }, []);
 
+  useEffect(() => {
+    const loadTheme = async () => {
+      const saved = await AsyncStorage.getItem('theme');
+      setIsDark(saved === 'dark');
+    };
+    loadTheme();
+  }, []);
+
+  const toggleTheme = async () => {
+    const newIsDark = !isDark;
+    setIsDark(newIsDark);
+    await AsyncStorage.setItem('theme', newIsDark ? 'dark' : 'light');
+  };
+
   const saveCourses = async (newCourses) => {
     setCourses(newCourses);
     await AsyncStorage.setItem('courses', JSON.stringify(newCourses));
@@ -32,18 +50,25 @@
   const onDeleteCourse = (id) => saveCourses(courses.filter((c) => c.id !== id));
   return (
     <NavigationContainer>
-      <Stack.Navigator initialRouteName="Home">
+      <Stack.Navigator
+        initialRouteName="Home"
+        screenOptions={{
+          headerStyle: { backgroundColor: theme.card },
+          headerTintColor: theme.text,
+          headerRight: () => <ThemeToggle isDark={isDark} theme={theme} onToggle={toggleTheme} />
+        }}
+      >
         <Stack.Screen name="Home">
-          {(props) => <HomeScreen {...props} courses={courses} />}
+          {(props) => <HomeScreen {...props} theme={theme} courses={courses} />}
         </Stack.Screen>
         <Stack.Screen name="CoursesList">
-          {(props) => <CoursesListScreen {...props} courses={courses} loading={loading} />}
+          {(props) => <CoursesListScreen {...props} theme={theme} courses={courses} loading={loading} />}
         </Stack.Screen>
         <Stack.Screen name="AddCourse">
-          {(props) => <AddCourseScreen {...props} onAddCourse={onAddCourse} />}
+          {(props) => <AddCourseScreen {...props} theme={theme} onAddCourse={onAddCourse} />}
         </Stack.Screen>
         <Stack.Screen name="CourseDetails">
-          {(props) => <CourseDetailsScreen {...props} courses={courses} onDeleteCourse={onDeleteCourse} />}
+          {(props) => <CourseDetailsScreen {...props} theme={theme} courses={courses} onDeleteCourse={onDeleteCourse} />}
         </Stack.Screen>
       </Stack.Navigator>
     </NavigationContainer>
```

## نتيجة مراجعة ألوان الشاشات (المهمة 7)

المراجعة الأخيرة على `main` بتاريخ 2027-01-02: كل الشاشات والمكوّنات تأخذ ألوانها من `theme`، ولا توجد ألوان ثابتة خارج `theme.js`.

| الملف | ما كان ناقصاً | الحالة |
|---|---|---|
| `HomeScreen` و `GpaBox` (معاوية) | ألوان ثابتة | تم |
| `AddCourseScreen` (قيس) | `borderColor` للحقول | تم |
| `CoursesListScreen` و `EmptyState` و `ThemeToggle` و `CourseCard` و `CourseDetailsScreen` | لا شيء | تم |
