const APP_VARIANT = process.env.APP_VARIANT;

const getAppName = () => {
  if (APP_VARIANT === 'development') return 'Kid\'s Quiz Tallying (Dev)';
  if (APP_VARIANT === 'preview') return 'Kid\'s Quiz Tallying (Preview)';
  return 'Kid\'s Quiz Tallying';
};

const getPackageName = () => {
  if (APP_VARIANT === 'development') return 'com.anonymous.KidsQuizTallying.dev';
  if (APP_VARIANT === 'preview') return 'com.anonymous.KidsQuizTallying.preview';
  return 'com.anonymous.KidsQuizTallying';
};

export default {
  "expo": {
    "name": getAppName(),
    "slug": "KidsQuizTallying",
    "version": "1.0.0-beta",
    "orientation": "landscape",
    "icon": "./assets/icon.png",
    "userInterfaceStyle": "automatic",
    "plugins": [
      [
        "react-native-legal",
        {
          "transitiveDepsMode": "all",
          "devDepsMode": "root-only"
        }
      ],
      [
        "expo-font",
        {
          "fonts": [
            "./assets/fonts/Roboto-Italic.ttf",
            "./assets/fonts/Roboto-Regular.ttf"
          ]
        }
      ],
      [
        "expo-asset"
      ]
    ],
    "ios": {
      "supportsTablet": true
    },
    "android": {
      "adaptiveIcon": {
        "backgroundColor": "#E6F4FE",
        "foregroundImage": "./assets/android-icon-foreground.png",
        "backgroundImage": "./assets/android-icon-background.png",
        "monochromeImage": "./assets/android-icon-monochrome.png"
      },
      "package": getPackageName()
    },
    "web": {
      "favicon": "./assets/favicon.png"
    },
    "extra": {
      "eas": {
        "projectId": "73423efa-89af-48a3-95ae-ce12fe28667c"
      }
    }
  }
}
