
import { StyleSheet, Text, View, Button } from 'react-native';

export default function DetailScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text>Open up App.js to working on your app!</Text>
      <Button title="Go to home screen" onPress={() => navigation.navigate('Home')} />



    <View>
      
    </View>













    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
