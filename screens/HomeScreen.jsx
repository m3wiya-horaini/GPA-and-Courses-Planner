import { View, Text } from 'react-native';

const HomeScreen = (props) => {
  return (
    <View>
      <Text>Home</Text>
        <Text>عدد المساقات: {props.courses.length}</Text>
    </View>
  );
};

export default HomeScreen;