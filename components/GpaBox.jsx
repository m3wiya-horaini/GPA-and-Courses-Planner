import { View, Text, StyleSheet } from 'react-native';

const GpaBox = (props) => {
  return (
    <View style={styles.box}>
      <Text style={styles.label}>المعدل التراكمي</Text>
      <Text style={styles.gpa}>{props.gpa.toFixed(2)}</Text>
      <Text style={styles.credits}>{props.totalCredits} ساعة معتمدة</Text>
    </View>
  );
};

export default GpaBox;

const styles = StyleSheet.create({
  box: { backgroundColor: '#35275F', borderRadius: 18, padding: 20, alignItems: 'center' },
  label: { color: '#D4CDEB', fontSize: 14 },
  gpa: { color: '#FFFFFF', fontSize: 40, fontWeight: 'bold', marginVertical: 4 },
  credits: { color: '#D4CDEB', fontSize: 13 }
});