import GpaBox from '../components/GpaBox';
import { useNavigation } from '@react-navigation/native';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';

const HomeScreen = (props) => {
  const nav = useNavigation();
  const theme = props.theme || {};
  const courses = props.courses || [];

  const semesters = [...new Set(courses.map((c) => c.semester))];
  const totalCredits = courses.reduce((sum, c) => sum + c.credits, 0);
  const totalPoints = courses.reduce((sum, c) => sum + c.grade * c.credits, 0);
  const gpa = totalCredits > 0 ? totalPoints / totalCredits : 0;

  return (
    <ScrollView
      style={{ backgroundColor: theme.bg }}
      contentContainerStyle={styles.container}
    >
      <Text style={[styles.title, { color: theme.text }]}>GPA Planner</Text>
      <Text style={{ color: theme.text }}>عدد المساقات: {courses.length}</Text>
      <GpaBox gpa={gpa} totalCredits={totalCredits} theme={theme} />

      <Pressable style={[styles.button, { backgroundColor: theme.primary }]} onPress={() => nav.navigate('AddCourse')}>
        <Text style={[styles.buttonText, { color: theme.card }]}>إضافة مساق</Text>
      </Pressable>

      <Pressable style={[styles.button, { backgroundColor: theme.primary }]} onPress={() => nav.navigate('CoursesList')}>
        <Text style={[styles.buttonText, { color: theme.card }]}>كل المساقات</Text>
      </Pressable>

      {semesters.length > 0 && <Text style={[styles.section, { color: theme.text }]}>الفصول</Text>}

      {semesters.map((semester) => (
        <Pressable
          key={semester}
          style={[styles.semesterButton, { backgroundColor: theme.card }]}
          onPress={() => nav.navigate('CoursesList', { semester })}
        >
          <Text style={{ color: theme.text }}>{semester}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: { padding: 20, gap: 12 },
  title: { fontSize: 26, fontWeight: 'bold', marginBottom: 8 },
  section: { fontSize: 18, fontWeight: 'bold', marginTop: 12 },
  button: { padding: 16, borderRadius: 12, alignItems: 'center' },
  buttonText: { fontWeight: 'bold', fontSize: 16 },
  semesterButton: { padding: 14, borderRadius: 12 }
});