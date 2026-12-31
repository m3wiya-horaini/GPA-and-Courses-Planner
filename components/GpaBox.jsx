import { View, Text, StyleSheet } from 'react-native';

const GpaBox = (props) => {
  const theme = props.theme || {};

  return (
    <View style={[styles.box, { backgroundColor: theme.card }]}>
      <Text style={[styles.label, { color: theme.muted }]}>المعدل التراكمي</Text>
      <Text style={[styles.gpa, { color: theme.primary }]}>{props.gpa.toFixed(2)}</Text>
      <Text style={[styles.credits, { color: theme.muted }]}>{props.totalCredits} ساعة معتمدة</Text>
    </View>
  );
};

export default GpaBox;

const styles = StyleSheet.create({
  box: { borderRadius: 18, padding: 20, alignItems: 'center' },
  label: { fontSize: 14 },
  gpa: { fontSize: 40, fontWeight: 'bold', marginVertical: 4 },
  credits: { fontSize: 13 }
});