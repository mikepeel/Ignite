import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeNavigationProp } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

export type RootStackParamList = {
  Welcome: undefined;
  Setup: undefined;
  Main: undefined;
  Dice: undefined;
  About: undefined;
  ContentNotice: undefined;
  PrivacyPolicy: undefined;
  Terms: undefined;
};

export type MainTabParamList = {
  Play: undefined;
  LevelUp: undefined;
  More: undefined;
};

export type WelcomeScreenProps = NativeStackScreenProps<RootStackParamList, 'Welcome'>;
export type SetupScreenProps = NativeStackScreenProps<RootStackParamList, 'Setup'>;
export type DiceScreenProps = NativeStackScreenProps<RootStackParamList, 'Dice'>;
export type AboutScreenProps = NativeStackScreenProps<RootStackParamList, 'About'>;
export type ContentNoticeScreenProps = NativeStackScreenProps<RootStackParamList, 'ContentNotice'>;
export type PrivacyPolicyScreenProps = NativeStackScreenProps<RootStackParamList, 'PrivacyPolicy'>;
export type TermsScreenProps = NativeStackScreenProps<RootStackParamList, 'Terms'>;
export type PlayTabProps = BottomTabScreenProps<MainTabParamList, 'Play'>;
export type LevelUpTabProps = BottomTabScreenProps<MainTabParamList, 'LevelUp'>;
export type MoreTabProps = BottomTabScreenProps<MainTabParamList, 'More'>;

export type PlayNavigation = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList, 'Play'>,
  NativeStackNavigationProp<RootStackParamList>
>;

export type MoreNavigation = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList, 'More'>,
  NativeStackNavigationProp<RootStackParamList>
>;
