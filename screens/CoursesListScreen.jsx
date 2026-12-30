import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { View, Text, TextInput, FlatList, ActivityIndicator, StyleSheet } from 'react-native';

import CourseCard from '../components/CourseCard';
import EmptyState from '../components/EmptyState';
import { lightTheme } from '../theme';

const CoursesListScreen = (props) => {
  const nav = useNavigation();
  const theme = props.theme || lightTheme;
  const courses = props.courses || [];
  const params = props.route.params || {};

  const [search, setSearch] = useState('');

  if (props.loading) {
    return (
      <View style={[styles.loading, { backgroundColor: theme.bg }]}>
        <ActivityIndicator size="large" color={theme.primary} />
      </View>
    );
  }

  const searchText = search.trim().toLowerCase();

  // no semester in params means show all semesters
  const filteredCourses = courses.filter((course) => {
    const matchSemester = !params.semester || course.semester === params.semester;
    const matchSearch =
      course.name.toLowerCase().includes(searchText) ||
      course.code.toLowerCase().includes(searchText);
    return matchSemester && matchSearch;
  });

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      {params.semester ? (
        <Text style={[styles.semester, { color: theme.text }]}>الفصل: {params.semester}</Text>
      ) : null}

      <TextInput
        style={[
          styles.search,
          { backgroundColor: theme.card, color: theme.text, borderColor: theme.muted }
        ]}
        placeholder="ابحث بالاسم أو الرمز"
        placeholderTextColor={theme.muted}
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        data={filteredCourses}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CourseCard
            course={item}
            theme={theme}
            onPress={() => nav.navigate('CourseDetails', { id: item.id })}
          />
        )}
        ListEmptyComponent={
          <EmptyState
            message={courses.length === 0 ? 'لا توجد مساقات بعد' : 'لا توجد نتائج'}
            theme={theme}
          />
        }
        keyboardShouldPersistTaps="handled"
      />
    </View>
  );
};

export default CoursesListScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  loading: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  semester: { fontSize: 18, fontWeight: 'bold', marginBottom: 12 },
  search: { borderWidth: 1, borderRadius: 10, padding: 12, fontSize: 15, marginBottom: 16 }
});
