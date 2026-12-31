/** App.js
 * This is the main file that is initially rendered by the app 
 */
import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './navigators/AppNavigator';
import FallbackScreen from './screens/FallbackScreen';
import { ErrorBoundary } from 'react-error-boundary';
import clearQuizStorage from './util/ClearQuizStorage';
import { QuizSettingsProvider } from './context/QuizSettingsContext';

export default function App() {
  return (
    <ErrorBoundary
      FallbackComponent={FallbackScreen}
      onReset={() => {
        clearQuizStorage();
      }}>
        
      <QuizSettingsProvider>
        <NavigationContainer
          documentTitle={{
            formatter: (options, route) =>
              `Kid's Quiz Scoring - ${options?.title ?? route?.name}`,  
          }}>
          <AppNavigator />
        </NavigationContainer>
      </QuizSettingsProvider>
    </ErrorBoundary>
  );
}