import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { View, Text, TextInput, Pressable, ScrollView, StyleSheet } from 'react-native';

const AddCourseScreen = (props) => {
  const nav = useNavigation();
  const theme = props.theme || {};

  const [data, setData] = useState({
    name: '',
    code: '',
    credits: '',
    grade: '',
    semester: ''
  });

  const [errors, setErrors] = useState({});

  
  const handleDataChange = (value, field) => {
    setData({ ...data, [field]: value });
  };

  const validate = () => {
    const newErrors = {};
    const credits = Number(data.credits);
    const grade = Number(data.grade);

    if (!data.name.trim()) {
      newErrors.name = 'اسم المساق مطلوب';
    }
    if (data.credits === '' || isNaN(credits) || credits < 1 || credits > 4) {
      newErrors.credits = 'الساعات من 1 إلى 4';
    }
    if (data.grade === '' || isNaN(grade) || grade < 0 || grade > 100) {
      newErrors.grade = 'العلامة من 0 إلى 100';
    }
    if (!data.semester.trim()) {
      newErrors.semester = 'الفصل مطلوب';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) {
      return;
    }

    props.onAddCourse({
      ...data,
      id: Date.now().toString(),
      name: data.name.trim(),
      code: data.code.trim(),
      semester: data.semester.trim(),
      credits: Number(data.credits),
      grade: Number(data.grade)
    });

    nav.goBack();
  };

  return (
    <ScrollView
      style={{ backgroundColor: theme.bg }}
      contentContainerStyle={styles.container}
    >
      <Text style={[styles.label, { color: theme.text }]}>اسم المساق</Text>
      <TextInput
        style={[styles.input, { backgroundColor: theme.card, color: theme.text, borderColor: theme.muted }]}
        placeholder="Mobile Programming"
        placeholderTextColor={theme.muted}
        value={data.name}
        onChangeText={(val) => handleDataChange(val, 'name')}
      />
      {errors.name ? <Text style={[styles.error, { color: theme.error }]}>{errors.name}</Text> : null}

      <Text style={[styles.label, { color: theme.text }]}>رمز المساق</Text>
      <TextInput
        style={[styles.input, { backgroundColor: theme.card, color: theme.text, borderColor: theme.muted }]}
        placeholder="T1309"
        placeholderTextColor={theme.muted}
        value={data.code}
        onChangeText={(val) => handleDataChange(val, 'code')}
      />

      <Text style={[styles.label, { color: theme.text }]}>الساعات</Text>
      <TextInput
        style={[styles.input, { backgroundColor: theme.card, color: theme.text, borderColor: theme.muted }]}
        placeholder="3"
        placeholderTextColor={theme.muted}
        keyboardType="numeric"
        value={data.credits}
        onChangeText={(val) => handleDataChange(val, 'credits')}
      />
      {errors.credits ? <Text style={[styles.error, { color: theme.error }]}>{errors.credits}</Text> : null}

      <Text style={[styles.label, { color: theme.text }]}>العلامة</Text>
      <TextInput
        style={[styles.input, { backgroundColor: theme.card, color: theme.text, borderColor: theme.muted }]}
        placeholder="88"
        placeholderTextColor={theme.muted}
        keyboardType="numeric"
        value={data.grade}
        onChangeText={(val) => handleDataChange(val, 'grade')}
      />
      {errors.grade ? <Text style={[styles.error, { color: theme.error }]}>{errors.grade}</Text> : null}

      <Text style={[styles.label, { color: theme.text }]}>الفصل</Text>
      <TextInput
        style={[styles.input, { backgroundColor: theme.card, color: theme.text, borderColor: theme.muted }]}
        placeholder="2026-1"
        placeholderTextColor={theme.muted}
        value={data.semester}
        onChangeText={(val) => handleDataChange(val, 'semester')}
      />
      {errors.semester ? <Text style={[styles.error, { color: theme.error }]}>{errors.semester}</Text> : null}

      <Pressable style={[styles.button, { backgroundColor: theme.primary }]} onPress={handleSubmit}>
        <Text style={[styles.buttonText, { color: theme.card }]}>حفظ المساق</Text>
      </Pressable>
    </ScrollView>
  );
};

export default AddCourseScreen;

const styles = StyleSheet.create({
  container: { padding: 20, gap: 6 },
  label: { fontSize: 15, fontWeight: 'bold', marginTop: 10 },
  input: { borderWidth: 1, borderRadius: 10, padding: 12, fontSize: 15 },
  error: { fontSize: 13 },
  button: { padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 20 },
  buttonText: { fontWeight: 'bold', fontSize: 16 }
});
