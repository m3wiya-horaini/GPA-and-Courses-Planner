import { Text, Pressable, StyleSheet } from 'react-native';

// button for headerRight, the theme state itself lives in App.js
const ThemeToggle = (props) => {
  const theme = props.theme || {};

  return (
    <Pressable style={styles.button} onPress={props.onToggle}>
      <Text style={[styles.text, { color: theme.primary }]}>
        {props.isDark ? 'Light' : 'Dark'}
      </Text>
    </Pressable>
  );
};

export default ThemeToggle;

const styles = StyleSheet.create({
  button: { paddingHorizontal: 16, paddingVertical: 8 },
  text: { fontSize: 15, fontWeight: 'bold' }
});
