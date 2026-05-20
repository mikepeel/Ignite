import React, { useEffect } from 'react';
import { View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  useFonts,
  CormorantGaramond_400Regular,
  CormorantGaramond_400Regular_Italic,
  CormorantGaramond_700Bold,
} from '@expo-google-fonts/cormorant-garamond';
import { Cinzel_400Regular, Cinzel_700Bold } from '@expo-google-fonts/cinzel';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';

import WelcomeScreen from './src/screens/WelcomeScreen';
import SetupScreen from './src/screens/SetupScreen';
import PlayScreen from './src/screens/PlayScreen';
import LevelUpScreen from './src/screens/LevelUpScreen';
import MoreScreen from './src/screens/MoreScreen';
import DiceScreen from './src/screens/DiceScreen';
import { colors, fonts } from './src/theme/colors';
import type { RootStackParamList, MainTabParamList } from './src/navigation/types';
import { useGameStore } from './src/store/useGameStore';

SplashScreen.preventAutoHideAsync();

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

function TabDot({ focused }: { focused: boolean }) {
  return (
    <View
      style={{
        width: 5,
        height: 5,
        borderRadius: 3,
        backgroundColor: focused ? colors.gold : 'transparent',
        marginBottom: 2,
      }}
    />
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.bg,
          borderTopColor: colors.creamFaint,
          borderTopWidth: 1,
          height: 60,
          paddingBottom: 10,
        },
        tabBarActiveTintColor: colors.gold,
        tabBarInactiveTintColor: colors.creamDim,
        tabBarLabelStyle: {
          fontFamily: fonts.cinzel,
          fontSize: 10,
          letterSpacing: 2,
        },
        tabBarIcon: ({ focused }) => <TabDot focused={focused} />,
      })}
    >
      <Tab.Screen name="Play" component={PlayScreen} />
      <Tab.Screen
        name="LevelUp"
        component={LevelUpScreen}
        options={{ tabBarLabel: 'Level Up' }}
      />
      <Tab.Screen name="More" component={MoreScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  const hasOnboarded = useGameStore((s) => s.hasOnboarded);

  const [fontsLoaded, fontError] = useFonts({
    CormorantGaramond_400Regular,
    CormorantGaramond_400Regular_Italic,
    CormorantGaramond_700Bold,
    Cinzel_400Regular,
    Cinzel_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="light" backgroundColor={colors.bg} />
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{ headerShown: false, animation: 'fade' }}
          initialRouteName={hasOnboarded ? 'Main' : 'Welcome'}
        >
          <Stack.Screen name="Welcome" component={WelcomeScreen} />
          <Stack.Screen name="Setup" component={SetupScreen} />
          <Stack.Screen name="Main" component={MainTabs} />
          <Stack.Screen
            name="Dice"
            component={DiceScreen}
            options={{ animation: 'slide_from_bottom' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
