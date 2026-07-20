import { StyleSheet, View } from 'react-native';
import DeleteData from './ApiBooks/DeleteData';




export default function App() {
  return (
    <View style={styles.container}>
    <DeleteData />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent:"center",
    alignItems:"center"
  },
});