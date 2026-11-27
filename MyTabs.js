import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import DetailScreen from './Screens/DetailScreen';
import HomeScreen from './Screens/HomeSceen';

const Tab = createBottomTabNavigator();

export default function MyTabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Home" component={HomeScreen} options={{
        headerShown: false
      }}/>
      <Tab.Screen name="Detail" component={DetailScreen} />
    </Tab.Navigator>
  );
}