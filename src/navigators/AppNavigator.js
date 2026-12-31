/** AppNavigator.js
 * Defines the naviagation for the app and options associated with the navigator
 */

import { createNativeStackNavigator } from '@react-navigation/native-stack';
//import InitializeQuestionLogic from '../screens/QuestionLogic';
//import Results from '../screens/Results';
import Settings from '../screens/Settings';
//import SetQuizzerNames from '../screens/SetQuizzerNames';
//import Review from '../screens/Review';
import SetRuleset from '../screens/SetRuleset';
import DetermineInitialScreen from '../storage/DetermineInitialScreen';
import Legal from '../screens/Legal';
import DisplayLegalText from '../screens/DisplayLegalText';
//import ClickwrapAgreement from '../screens/ClickwrapAgreement';
import OSSWebNotice from '../screens/OSSWebNotice';
import Home from '../screens/Home';
import { useAutosaveContexts } from '../storage/StoreContexts';
import { useLoadContexts } from '../storage/LoadContexts';

const Stack = createNativeStackNavigator();

/**
 * Whatever is on top is what is initially rendered
 * @returns a stack navigator
 */
const AppNavigator = () => {
// Activate autosaving and loading for contexts
useAutosaveContexts();
useLoadContexts();

return (
    <Stack.Navigator screenOptions={{ headerShown: false, gestureEnabled: false }}>
      <Stack.Screen name="DetermineInitialScreen" component={DetermineInitialScreen} />
      <Stack.Screen name="Home" component={Home} />
      <Stack.Screen name="Legal" component={Legal} />
      <Stack.Screen name="DisplayLegalText" component={DisplayLegalText} />
      <Stack.Screen name="OSSWebNotice" component={OSSWebNotice} />
      <Stack.Screen name="SetRuleset" component={SetRuleset} />
      <Stack.Screen name="Settings" component={Settings} />
    </Stack.Navigator>
  );
}

export default AppNavigator;