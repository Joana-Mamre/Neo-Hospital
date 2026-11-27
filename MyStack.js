import { createStackNavigator } from '@react-navigation/stack';

import OnboardingScreen from './Screens/OnboardingScreen';
import MyTabs from './MyTabs';

const Stack = createStackNavigator();

export default function MyStack() {
  return (
    <Stack.Navigator
      initialRouteName="Onboarding"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="Main" component={MyTabs} />
    </Stack.Navigator>
  );
}