import { View, Text, StyleSheet } from 'react-native';

const EmptyState = (props) => {
  const theme = props.theme || {};

  return (
    <View style={styles.container}>
      <Text style={[styles.message, { color: theme.muted }]}>{props.message}</Text>
    </View>
  );
};

export default EmptyState;

const styles = StyleSheet.create({
  container: { padding: 40, alignItems: 'center' },
  message: { fontSize: 16, textAlign: 'center' }
});
