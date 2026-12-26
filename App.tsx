import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  useFonts,
  CormorantGaramond_400Regular,
  CormorantGaramond_400Regular_Italic,
  CormorantGaramond_700Bold,
} from '@expo-google-fonts/cormorant-garamond';
import { Cinzel_400Regular, Cinzel_700Bold } from '@expo-google-fonts/cinzel';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';

import AgeGateScreen from './src/screens/AgeGateScreen';
import WelcomeScreen from './src/screens/WelcomeScreen';
import SetupScreen from './src/screens/SetupScreen';
import PlayScreen from './src/screens/PlayScreen';
import LevelUpScreen from './src/screens/LevelUpScreen';
import MoreScreen from './src/screens/MoreScreen';
import DiceScreen from './src/screens/DiceScreen';
import AboutScreen from './src/screens/AboutScreen';
import ContentNoticeScreen from './src/screens/ContentNoticeScreen';
import PrivacyPolicyScreen from './src/screens/PrivacyPolicyScreen';
import TermsScreen from './src/screens/TermsScreen';
import { colors, fonts } from './src/theme/colors';
import type { RootStackParamList, MainTabParamList } from './src/navigation/types';
import { useGameStore } from './src/store/useGameStore';
import PrivacyCover from './src/components/PrivacyCover';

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
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={() => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.bg,
          borderTopColor: colors.creamFaint,
          borderTopWidth: 1,
          height: 52 + insets.bottom,
          paddingBottom: Math.max(insets.bottom, 8),
          paddingTop: 6,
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
  const ageVerified = useGameStore((s) => s.ageVerified);
  const [storeHydrated, setStoreHydrated] = useState(() => useGameStore.persist.hasHydrated());

  const [fontsLoaded, fontError] = useFonts({
    CormorantGaramond_400Regular,
    CormorantGaramond_400Regular_Italic,
    CormorantGaramond_700Bold,
    Cinzel_400Regular,
    Cinzel_700Bold,
  });

  useEffect(() => {
    const unsubscribe = useGameStore.persist.onFinishHydration(() => {
      setStoreHydrated(true);
    });
    if (useGameStore.persist.hasHydrated()) {
      setStoreHydrated(true);
    }
    return unsubscribe;
  }, []);

  useEffect(() => {
    if ((fontsLoaded || fontError) && storeHydrated) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError, storeHydrated]);

  if ((!fontsLoaded && !fontError) || !storeHydrated) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <View style={{ flex: 1 }}>
        <StatusBar style="light" backgroundColor={colors.bg} />
        {!ageVerified ? (
          <AgeGateScreen />
        ) : (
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
              <Stack.Screen name="About" component={AboutScreen} />
              <Stack.Screen name="ContentNotice" component={ContentNoticeScreen} />
              <Stack.Screen name="PrivacyPolicy" component={PrivacyPolicyScreen} />
              <Stack.Screen name="Terms" component={TermsScreen} />
            </Stack.Navigator>
          </NavigationContainer>
        )}
        <PrivacyCover />
      </View>
    </SafeAreaProvider>
  );
}
