import { useNavigation } from '@react-navigation/native';
import { View, Text, Pressable, StyleSheet } from 'react-native';

const CourseDetailsScreen = (props) => {
  const nav = useNavigation();
  const theme = props.theme || {};
  const courses = props.courses || [];
  const params = props.route.params || {};

  // find the course that has the id we got from the list
  const course = courses.find((c) => c.id === params.id);

  if (!course) {
    return (
      <View style={[styles.container, { backgroundColor: theme.bg }]}>
        <Text style={{ color: theme.text }}>المساق غير موجود</Text>
      </View>
    );
  }

  const handleDelete = () => {
    props.onDeleteCourse(course.id);
    nav.goBack();
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <Text style={[styles.title, { color: theme.text }]}>{course.name}</Text>
      <Text style={{ color: theme.muted }}>الرمز: {course.code}</Text>
      <Text style={{ color: theme.text }}>الساعات: {course.credits}</Text>
      <Text style={{ color: theme.text }}>العلامة: {course.grade}</Text>
      <Text style={{ color: theme.text }}>الفصل: {course.semester}</Text>

      <Pressable style={[styles.button, { backgroundColor: theme.primary }]} onPress={handleDelete}>
        <Text style={[styles.buttonText, { color: theme.card }]}>حذف المساق</Text>
      </Pressable>
    </View>
  );
};

export default CourseDetailsScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, gap: 8 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 8 },
  button: { padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 20 },
  buttonText: { fontWeight: 'bold', fontSize: 16 }
});
