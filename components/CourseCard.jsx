import { Text, Pressable, StyleSheet } from 'react-native';

const CourseCard = (props) => {
  const course = props.course;
  const theme = props.theme || {};

  return (
    <Pressable style={[styles.card, { backgroundColor: theme.card }]} onPress={props.onPress}>
      <Text style={[styles.name, { color: theme.text }]}>{course.name}</Text>
      <Text style={{ color: theme.muted }}>{course.code} · {course.semester}</Text>
      <Text style={{ color: theme.text }}>الساعات: {course.credits}</Text>
      <Text style={[styles.grade, { color: theme.primary }]}>العلامة: {course.grade}</Text>
    </Pressable>
  );
};

export default CourseCard;

const styles = StyleSheet.create({
  card: { padding: 16, borderRadius: 14, marginBottom: 12, gap: 4 },
  name: { fontSize: 17, fontWeight: 'bold' },
  grade: { fontWeight: 'bold' }
});
