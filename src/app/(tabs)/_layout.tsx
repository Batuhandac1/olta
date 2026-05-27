import { Tabs } from 'expo-router';
import { Compass, Search, Sparkles, Ticket, User } from 'lucide-react-native';
import { Platform, StyleSheet, type ColorValue } from 'react-native';

import { FontFamily } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type IconProps = { color: ColorValue; size: number; focused: boolean };

const ICON_SIZE = 24;

const makeIcon =
  (Icon: typeof Compass) =>
  ({ color, focused }: IconProps) => {
    const c = color as string;
    return (
      <Icon
        color={c}
        size={ICON_SIZE}
        strokeWidth={focused ? 2.4 : 2}
        fill={focused ? c : 'transparent'}
        fillOpacity={focused ? 0.18 : 0}
      />
    );
  };

export default function TabsLayout() {
  const theme = useTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.primary,
        tabBarInactiveTintColor: theme.ink3,
        tabBarLabelStyle: {
          fontFamily: FontFamily.bodySemi,
          fontSize: 11,
          letterSpacing: 0.2,
          marginTop: -2,
        },
        tabBarStyle: {
          backgroundColor: theme.surface,
          borderTopColor: theme.line,
          borderTopWidth: StyleSheet.hairlineWidth,
          height: Platform.OS === 'ios' ? 84 : 64,
          paddingTop: 6,
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{ title: 'keşif', tabBarIcon: makeIcon(Compass) }}
      />
      <Tabs.Screen
        name="sana"
        options={{ title: 'sana', tabBarIcon: makeIcon(Sparkles) }}
      />
      <Tabs.Screen
        name="ara"
        options={{ title: 'ara', tabBarIcon: makeIcon(Search) }}
      />
      <Tabs.Screen
        name="biletler"
        options={{ title: 'biletler', tabBarIcon: makeIcon(Ticket) }}
      />
      <Tabs.Screen
        name="sen"
        options={{ title: 'sen', tabBarIcon: makeIcon(User) }}
      />
    </Tabs>
  );
}
