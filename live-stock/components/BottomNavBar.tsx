import { MaterialIcons } from '@expo/vector-icons';
import { usePathname, useRouter } from 'expo-router';
import React from 'react';
import { Platform, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BOTTOM_NAV_CONTENT_HEIGHT } from '../constants';

export function BottomNavBar() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const pathname = usePathname();

  const navItems = [
    { name: 'Home', icon: 'dashboard', route: '/' },
    { name: 'Batches', icon: 'inventory-2', route: '/batches' },
    { name: 'Branches', icon: 'store', route: '/branches' },
    { name: 'Reports', icon: 'analytics', route: '/reports' },
    { name: 'Profile', icon: 'person', route: '/profile' },
  ] as const;

  return (
    <View
      style={{
        position: 'absolute',
        bottom: 0,
        width: '100%',
        zIndex: 50,
        backgroundColor: '#ffffff',
        paddingBottom: Math.max(insets.bottom, 0),
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        borderTopWidth: 0.5,
        borderTopColor: 'rgba(0,0,0,0.05)',
        ...Platform.select({
          ios: {
            shadowColor: '#000',
            shadowOpacity: 0.08,
            shadowRadius: 16,
            shadowOffset: { width: 0, height: -4 },
          },
          android: { elevation: 24 },
          default: {
            shadowColor: '#000',
            shadowOpacity: 0.08,
            shadowRadius: 16,
            shadowOffset: { width: 0, height: -4 },
          },
        }),
      }}
    >
      <View style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 8,
        height: BOTTOM_NAV_CONTENT_HEIGHT,
        width: '100%',
      }}>
        {navItems.map((item) => {
          const isActive = pathname === item.route;
          return (
            <TouchableOpacity
              key={item.name}
              style={{
                flex: 1,
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
              }}
              onPress={() => router.push(item.route)}
              activeOpacity={0.7}
            >
              <View style={{
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 16,
                width: 56,
                height: 32,
                backgroundColor: isActive ? '#007d3a' : 'transparent',
              }}>
                <MaterialIcons
                  name={item.icon}
                  size={22}
                  color={isActive ? '#ffffff' : '#71717a'}
                />
              </View>
              <Text
                style={{
                  fontSize: 10,
                  fontWeight: '700',
                  marginTop: 4,
                  color: isActive ? '#007d3a' : '#71717a',
                }}
              >
                {item.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}
