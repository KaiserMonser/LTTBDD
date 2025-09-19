import { StyleSheet, Text, View } from 'react-native';
import { Card } from 'react-native-paper';

import Screen_01 from './screens/Screen_01'
// import Screen_02 from './screens/Screen_02'
import Screen_03 from './screens/Screen_03'



export default function App() {
  return (
   <Screen_01/>
  //  <Screen_02/>
  //  <Screen_03/>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#ecf0f1',
    padding: 8,
  },
  paragraph: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
