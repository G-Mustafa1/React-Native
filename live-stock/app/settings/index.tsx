import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    Image,
    ScrollView,
    Switch,
    Text,
    TouchableOpacity,
    View
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BottomNavBar } from "../../components/BottomNavBar";
import { TopAppBar } from "../../components/TopAppBar";
import {
    DEFAULT_AVATAR_URL,
    SCROLL_BOTTOM_PADDING,
    SCROLL_TOP_OFFSET,
} from "../../constants";

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [biometricEnabled, setBiometricEnabled] = useState(true);

  return (
    <View className="flex-1 bg-background">
      {/* Use the shared TopAppBar component */}
      <TopAppBar label="Settings" showBack />

      <ScrollView
        contentContainerStyle={{
          paddingTop: insets.top + SCROLL_TOP_OFFSET,
          paddingBottom: SCROLL_BOTTOM_PADDING,
          paddingHorizontal: 24,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Header Section */}
        <View
          className="mb-12 flex-row flex-wrap items-center gap-6 bg-surface-container-lowest p-6 rounded-xl mt-4"
          style={{
            elevation: 2,
            shadowColor: "#000",
            shadowOpacity: 0.04,
            shadowRadius: 16,
            shadowOffset: { height: 4, width: 0 },
          }}
        >
          <View className="relative mx-auto md:mx-0">
            <View className="w-24 h-24 rounded-full overflow-hidden bg-surface-container-high border-4 border-surface-container-low">
              <Image
                source={{
                  uri: DEFAULT_AVATAR_URL,
                }}
                className="w-full h-full object-cover"
              />
            </View>
            <TouchableOpacity
              className="absolute bottom-0 right-0 bg-primary p-2 rounded-full border-2 border-white"
              style={{ overflow: "hidden", borderRadius: 16 }}
            >
              <MaterialIcons name="edit" size={14} color="white" />
            </TouchableOpacity>
          </View>
          <View className="flex-1 items-center md:items-start text-center md:text-left mt-2 md:mt-0">
            <Text className="text-2xl font-headline font-extrabold tracking-tight text-on-background">
              Eleanor Vance
            </Text>
            <Text className="text-outline font-body text-sm mt-1">
              Farm Manager • Willow Creek
            </Text>
            <View className="mt-3 flex-row flex-wrap gap-2 justify-center md:justify-start">
              <View className="bg-secondary-container rounded-full px-3 py-1">
                <Text className="text-on-secondary-container text-[10px] font-semibold tracking-wide uppercase font-body">
                  Admin
                </Text>
              </View>
              <View className="bg-surface-container rounded-full px-3 py-1">
                <Text className="text-outline text-[10px] font-semibold tracking-wide uppercase font-body">
                  Premium
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Settings Groups */}
        <View className="space-y-10">
          {/* Account Section */}
          <View className="space-y-4 mb-8">
            <Text className="text-xs font-headline font-bold text-primary tracking-widest uppercase px-2 mb-2">
              Account
            </Text>
            <View
              className="bg-surface-container-lowest rounded-xl overflow-hidden"
              style={{ elevation: 1 }}
            >
              <TouchableOpacity className="w-full flex-row items-center justify-between p-5 active:bg-surface-container-low transition-colors">
                <View className="flex-row items-center gap-4">
                  <MaterialIcons
                    name="person"
                    size={24}
                    className="text-outline"
                  />
                  <Text className="font-body font-medium text-on-surface">
                    Profile Info
                  </Text>
                </View>
                <MaterialIcons
                  name="chevron-right"
                  size={24}
                  className="text-outline-variant"
                />
              </TouchableOpacity>
              <View className="h-[1px] bg-background w-full" />
              <TouchableOpacity className="w-full flex-row items-center justify-between p-5 active:bg-surface-container-low transition-colors">
                <View className="flex-row items-center gap-4">
                  <MaterialIcons
                    name="lock-reset"
                    size={24}
                    className="text-outline"
                  />
                  <Text className="font-body font-medium text-on-surface">
                    Change Password
                  </Text>
                </View>
                <MaterialIcons
                  name="chevron-right"
                  size={24}
                  className="text-outline-variant"
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* App Settings Section */}
          <View className="space-y-4 mb-8">
            <Text className="text-xs font-headline font-bold text-primary tracking-widest uppercase px-2 mb-2">
              App Settings
            </Text>
            <View
              className="bg-surface-container-lowest rounded-xl overflow-hidden"
              style={{ elevation: 1 }}
            >
              <TouchableOpacity className="w-full flex-row items-center justify-between p-5 active:bg-surface-container-low transition-colors">
                <View className="flex-row items-center gap-4">
                  <MaterialIcons
                    name="notifications"
                    size={24}
                    className="text-outline"
                  />
                  <Text className="font-body font-medium text-on-surface">
                    Notifications
                  </Text>
                </View>
                <View className="flex-row items-center gap-2">
                  <Text className="text-xs text-outline font-medium font-body">
                    On
                  </Text>
                  <MaterialIcons
                    name="chevron-right"
                    size={24}
                    className="text-outline-variant"
                  />
                </View>
              </TouchableOpacity>
              <View className="h-[1px] bg-background w-full" />
              <TouchableOpacity className="w-full flex-row items-center justify-between p-5 active:bg-surface-container-low transition-colors">
                <View className="flex-row items-center gap-4">
                  <MaterialIcons
                    name="palette"
                    size={24}
                    className="text-outline"
                  />
                  <Text className="font-body font-medium text-on-surface">
                    Appearance
                  </Text>
                </View>
                <View className="flex-row items-center gap-2">
                  <Text className="text-xs text-outline font-medium font-body">
                    System
                  </Text>
                  <MaterialIcons
                    name="chevron-right"
                    size={24}
                    className="text-outline-variant"
                  />
                </View>
              </TouchableOpacity>
              <View className="h-[1px] bg-background w-full" />
              <TouchableOpacity className="w-full flex-row items-center justify-between p-5 active:bg-surface-container-low transition-colors">
                <View className="flex-row items-center gap-4">
                  <MaterialIcons
                    name="language"
                    size={24}
                    className="text-outline"
                  />
                  <Text className="font-body font-medium text-on-surface">
                    Language
                  </Text>
                </View>
                <View className="flex-row items-center gap-2">
                  <Text className="text-xs text-outline font-medium font-body">
                    English (US)
                  </Text>
                  <MaterialIcons
                    name="chevron-right"
                    size={24}
                    className="text-outline-variant"
                  />
                </View>
              </TouchableOpacity>
            </View>
          </View>

          {/* Security Section */}
          <View className="space-y-4 mb-8">
            <Text className="text-xs font-headline font-bold text-primary tracking-widest uppercase px-2 mb-2">
              Security
            </Text>
            <View
              className="bg-surface-container-lowest rounded-xl overflow-hidden"
              style={{ elevation: 1 }}
            >
              <View className="w-full flex-row items-center justify-between p-5">
                <View className="flex-row items-center gap-4">
                  <MaterialIcons
                    name="fingerprint"
                    size={24}
                    className="text-outline"
                  />
                  <Text className="font-body font-medium text-on-surface">
                    Biometric Lock
                  </Text>
                </View>
                <Switch
                  value={biometricEnabled}
                  onValueChange={setBiometricEnabled}
                  trackColor={{ false: "#e5e9e6", true: "#00612c" }}
                  thumbColor={"#ffffff"}
                />
              </View>
              <View className="h-[1px] bg-background w-full" />
              <TouchableOpacity className="w-full flex-row items-center justify-between p-5 active:bg-surface-container-low transition-colors">
                <View className="flex-row items-center gap-4">
                  <MaterialIcons
                    name="devices"
                    size={24}
                    className="text-outline"
                  />
                  <Text className="font-body font-medium text-on-surface">
                    Device Management
                  </Text>
                </View>
                <MaterialIcons
                  name="chevron-right"
                  size={24}
                  className="text-outline-variant"
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* About Section */}
          <View className="space-y-4 mb-8">
            <Text className="text-xs font-headline font-bold text-primary tracking-widest uppercase px-2 mb-2">
              About
            </Text>
            <View
              className="bg-surface-container-lowest rounded-xl overflow-hidden"
              style={{ elevation: 1 }}
            >
              <View className="w-full flex-row items-center justify-between p-5">
                <View className="flex-row items-center gap-4">
                  <MaterialIcons
                    name="info"
                    size={24}
                    className="text-outline"
                  />
                  <Text className="font-body font-medium text-on-surface">
                    Version
                  </Text>
                </View>
                <Text className="text-xs text-outline font-semibold font-body">
                  2.4.12-pro
                </Text>
              </View>
              <View className="h-[1px] bg-background w-full" />
              <TouchableOpacity className="w-full flex-row items-center justify-between p-5 active:bg-surface-container-low transition-colors">
                <View className="flex-row items-center gap-4">
                  <MaterialIcons
                    name="gavel"
                    size={24}
                    className="text-outline"
                  />
                  <Text className="font-body font-medium text-on-surface">
                    Terms of Service
                  </Text>
                </View>
                <MaterialIcons
                  name="open-in-new"
                  size={20}
                  className="text-outline-variant"
                />
              </TouchableOpacity>
              <View className="h-[1px] bg-background w-full" />
              <TouchableOpacity className="w-full flex-row items-center justify-between p-5 active:bg-surface-container-low transition-colors">
                <View className="flex-row items-center gap-4">
                  <MaterialIcons
                    name="privacy-tip"
                    size={24}
                    className="text-outline"
                  />
                  <Text className="font-body font-medium text-on-surface">
                    Privacy Policy
                  </Text>
                </View>
                <MaterialIcons
                  name="open-in-new"
                  size={20}
                  className="text-outline-variant"
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Log Out */}
          <TouchableOpacity
            onPress={() => router.replace("../../login")}
            className="w-full py-5 flex-row items-center justify-center gap-2 rounded-xl active:bg-error-container/20 transition-colors mb-4"
          >
            <MaterialIcons name="logout" size={20} className="text-error" />
            <Text className="text-error font-headline font-bold text-sm tracking-widest uppercase">
              Log Out
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <BottomNavBar />
    </View>
  );
}
