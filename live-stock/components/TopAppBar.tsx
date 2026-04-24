import React from 'react';
import { View, Text, Image, TouchableOpacity, Platform, Pressable } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { DEFAULT_AVATAR_URL, TOP_BAR_BG, TOP_BAR_CONTENT_HEIGHT } from '../constants';

interface TopAppBarProps {
  /** Label shown in the bar. Defaults to 'Saylani Livestock' */
  label?: string;
  /** When true: shows ← back button and centers label (inner screens) */
  showBack?: boolean;
}

export function TopAppBar({ label = 'Saylani Livestock ', showBack = false }: TopAppBarProps) {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  /* ── Inner page bar: ← back | label centered ── */
  if (showBack) {
    return (
      <View
        style={{
          paddingTop: insets.top,
          zIndex: 50,
          position: 'absolute',
          top: 0,
          width: '100%',
          backgroundColor: TOP_BAR_BG,
          borderBottomWidth: 0.5,
          borderBottomColor: 'rgba(0,0,0,0.05)',
          ...Platform.select({
            ios: { shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 4, shadowOffset: { width: 0, height: 2 } },
            android: { elevation: 2 },
            default: {},
          }),
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', height: TOP_BAR_CONTENT_HEIGHT, paddingHorizontal: 16, width: '100%' }}>
          <TouchableOpacity
            onPress={handleBack}
            style={{
              width: 40, height: 40, borderRadius: 20,
              alignItems: 'center', justifyContent: 'center',
              backgroundColor: 'rgba(255,255,255,0.8)',
              borderWidth: 1, borderColor: 'rgba(0,77,36,0.1)',
            }}
          >
            <MaterialIcons name="arrow-back" size={20} color="#004d24" />
          </TouchableOpacity>
          <Text
            numberOfLines={1}
            style={{
              flex: 1, textAlign: 'center',
              fontSize: 18, fontWeight: '800',
              letterSpacing: -0.3, color: '#004d24',
              fontFamily: 'Manrope_700Bold',
            }}
          >
            {label}
          </Text>
          <View style={{ width: 40, height: 40 }} />
        </View>
      </View>
    );
  }

  /* ── Home / root bar: avatar | app name | notifications ── */
  return (
    <View
      style={{
        paddingTop: insets.top,
        zIndex: 50,
        position: 'absolute',
        top: 0,
        width: '100%',
        backgroundColor: TOP_BAR_BG,
        borderBottomWidth: 0.5,
        borderBottomColor: 'rgba(0,0,0,0.05)',
        ...Platform.select({
          ios: { shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 4, shadowOffset: { width: 0, height: 2 } },
          android: { elevation: 2 },
          default: {},
        }),
      }}
    >
      <View style={{
        flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
        paddingHorizontal: 24, height: TOP_BAR_CONTENT_HEIGHT + 8, width: '100%', marginTop: 2,
      }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          {/* Profile Image */}
          <Pressable
            onPress={() => {
              router.push("/profile");
            }}
            hitSlop={10}
            style={{
              width: 40, height: 40, borderRadius: 20, overflow: 'hidden',
              borderWidth: 2, borderColor: 'rgba(0,125,58,0.1)',
            }}
          >
            <Image
              source={{ uri: DEFAULT_AVATAR_URL }}
              style={{ width: '100%', height: '100%' }}
              resizeMode="cover"
            />
          </Pressable>

          {/* Label/Name */}
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => {
              router.push("/");
            }}
          >
            <Text style={{
              fontSize: 20, fontWeight: '800',
              letterSpacing: -0.3, color: '#004d24',
              fontFamily: 'Manrope_700Bold',
            }}>
              {label}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Notification Icon */}
        <TouchableOpacity
          style={{
            width: 40, height: 40,
            alignItems: 'center', justifyContent: 'center',
            borderRadius: 20,
            backgroundColor: 'rgba(255,255,255,0.5)',
            borderWidth: 1, borderColor: 'rgba(0,77,36,0.1)',
          }}
        >
          <MaterialIcons name="notifications" size={22} color="#004d24" />
        </TouchableOpacity>
      </View>
    </View>
  );
}
