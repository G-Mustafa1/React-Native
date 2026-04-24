import { MaterialIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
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
import { TopAppBar as AppTopBar } from "../../components/TopAppBar";
import {
    DEFAULT_AVATAR_URL,
    SCROLL_BOTTOM_PADDING,
    SCROLL_TOP_OFFSET,
} from "../../constants";

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [pushEnabled, setPushEnabled] = useState(true);
  const [criticalOnly, setCriticalOnly] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <View className="flex-1 bg-background">
      {/* TopAppBar */}
      <AppTopBar />

      <ScrollView
        contentContainerStyle={{
          paddingTop: insets.top + SCROLL_TOP_OFFSET,
          paddingBottom: SCROLL_BOTTOM_PADDING,
          paddingHorizontal: 24,
        }}
        showsVerticalScrollIndicator={false}
      >
        <View className="space-y-10 pt-4">
          <View
            className="bg-surface-container-lowest rounded-[24px] p-8 mt-4"
            style={{
              elevation: 4,
              shadowColor: "#00612c",
              shadowOpacity: 0.08,
              shadowRadius: 32,
              shadowOffset: { height: 16, width: 0 },
            }}
          >
            <View className="items-center mb-6">
              <View className="relative">
                <View
                  className="w-32 h-32 rounded-[24px] overflow-hidden border-4 border-surface-container-low"
                  style={{
                    elevation: 8,
                    shadowColor: "#000",
                    shadowOpacity: 0.15,
                    shadowRadius: 10,
                  }}
                >
                  <Image
                    source={{
                      uri: DEFAULT_AVATAR_URL,
                    }}
                    className="w-full h-full object-cover"
                  />
                </View>
                <TouchableOpacity
                  className="absolute -bottom-2 -right-2 bg-primary w-10 h-10 rounded-full flex items-center justify-center border-4 border-surface-container-lowest"
                  style={{ elevation: 4, overflow: "hidden", borderRadius: 20 }}
                  onPress={() => router.push("/profile/edit")}
                >
                  <MaterialIcons name="edit" size={16} color="white" />
                </TouchableOpacity>
              </View>
            </View>

            <View className="items-center">
              <Text className="text-3xl font-headline font-extrabold tracking-tight text-on-surface">
                Arshad Mehmood
              </Text>
              <Text className="text-primary font-medium mt-1 font-body">
                Regional Operations Manager
              </Text>

              <View className="mt-4 flex-row flex-wrap justify-center gap-3">
                <View className="bg-secondary-container rounded-full px-4 py-1.5">
                  <Text className="text-on-secondary-container text-xs font-semibold uppercase tracking-wider font-body">
                    Verified Admin
                  </Text>
                </View>
                <View className="bg-surface-container-high rounded-full px-4 py-1.5">
                  <Text className="text-on-surface-variant text-xs font-semibold uppercase tracking-wider font-body">
                    Punjab Sector
                  </Text>
                </View>
              </View>

              <View className="mt-8 flex-row w-full border-t border-surface-container-low pt-6">
                <View className="flex-1 items-center">
                  <Text className="text-[10px] uppercase tracking-widest text-outline font-bold mb-1 font-body text-center">
                    Livestock
                  </Text>
                  <Text className="text-xl font-headline font-bold text-on-surface">
                    1,248
                  </Text>
                </View>
                <View className="flex-1 border-x border-surface-container-low px-4 items-center">
                  <Text className="text-[10px] uppercase tracking-widest text-outline font-bold mb-1 font-body text-center">
                    Alerts
                  </Text>
                  <Text className="text-xl font-headline font-bold text-error">
                    04
                  </Text>
                </View>
                <View className="flex-1 items-center">
                  <Text className="text-[10px] uppercase tracking-widest text-outline font-bold mb-1 font-body text-center">
                    Health
                  </Text>
                  <Text className="text-xl font-headline font-bold text-primary">
                    98%
                  </Text>
                </View>
              </View>
            </View>
          </View>

          <View className="space-y-6 flex-row gap-4 h-48 w-full mt-6 mb-6">
            <LinearGradient
              colors={["#00612c", "#007d3a"]}
              className="flex-1 rounded-[24px] p-6 shadow-xl relative overflow-hidden"
              style={{ elevation: 8 }}
            >
              <Text className="font-headline font-bold text-lg mb-2 text-on-primary-container">
                Pastoral Pro
              </Text>
              <Text className="text-sm text-on-primary-container/90 leading-relaxed mb-4 font-body">
                Advanced management suite active.
              </Text>
              <TouchableOpacity
                className="absolute bottom-6 left-6 right-6 bg-white/20 py-3 rounded-xl items-center"
                style={{ backdropFilter: "blur(10px)" }}
                onPress={() => router.push("../../(admin)/reports")}
              >
                <Text className="text-white font-bold text-sm font-body">
                  View Analytics
                </Text>
              </TouchableOpacity>
            </LinearGradient>

            <View className="w-1/3 bg-surface-container-low p-6 rounded-[24px] justify-between">
              <View>
                <MaterialIcons
                  name="cloud-done"
                  size={24}
                  className="text-primary mb-3"
                />
                <Text className="text-xs text-outline font-bold uppercase tracking-widest">
                  Sync
                </Text>
              </View>
              <Text className="text-xs font-medium font-body text-on-surface leading-tight">
                Data backed up 2m ago.
              </Text>
            </View>
          </View>

          <View className="space-y-6 pt-4 mb-6">
            <View className="flex-row items-center gap-3 px-2 mb-4">
              <MaterialIcons
                name="manage-accounts"
                size={24}
                className="text-primary"
              />
              <Text className="text-xl font-headline font-bold text-on-surface">
                Account Settings
              </Text>
            </View>

            <View className="bg-surface-container-lowest rounded-[24px] overflow-hidden">
              <View className="p-2 space-y-1">
                <TouchableOpacity
                  onPress={() => router.push("/settings")}
                  className="w-full flex-row items-center justify-between p-4 rounded-2xl active:bg-surface-container-low transition-colors"
                >
                  <View className="flex-row items-center gap-4">
                    <View className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center">
                      <MaterialIcons
                        name="person-outline"
                        size={20}
                        className="text-outline"
                      />
                    </View>
                    <View>
                      <Text className="text-sm font-bold text-on-surface font-body">
                        Personal Information
                      </Text>
                      <Text className="text-xs text-outline font-body mt-0.5">
                        Name, email, and phone
                      </Text>
                    </View>
                  </View>
                  <MaterialIcons
                    name="chevron-right"
                    size={24}
                    className="text-outline"
                  />
                </TouchableOpacity>

                <TouchableOpacity className="w-full flex-row items-center justify-between p-4 rounded-2xl active:bg-surface-container-low transition-colors">
                  <View className="flex-row items-center gap-4">
                    <View className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center">
                      <MaterialIcons
                        name="lock"
                        size={20}
                        className="text-outline"
                      />
                    </View>
                    <View>
                      <Text className="text-sm font-bold text-on-surface font-body">
                        Security & Password
                      </Text>
                      <Text className="text-xs text-outline font-body mt-0.5">
                        2FA, auth changes
                      </Text>
                    </View>
                  </View>
                  <MaterialIcons
                    name="chevron-right"
                    size={24}
                    className="text-outline"
                  />
                </TouchableOpacity>

                <TouchableOpacity className="w-full flex-row items-center justify-between p-4 rounded-2xl active:bg-surface-container-low transition-colors">
                  <View className="flex-row items-center gap-4">
                    <View className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center">
                      <MaterialIcons
                        name="language"
                        size={20}
                        className="text-outline"
                      />
                    </View>
                    <View>
                      <Text className="text-sm font-bold text-on-surface font-body">
                        Language Preferences
                      </Text>
                      <Text className="text-xs text-outline font-body mt-0.5">
                        English (US), Urdu
                      </Text>
                    </View>
                  </View>
                  <MaterialIcons
                    name="chevron-right"
                    size={24}
                    className="text-outline"
                  />
                </TouchableOpacity>
              </View>
            </View>
          </View>

          <View className="space-y-6 mb-10">
            <View className="flex-row items-center gap-3 px-2 mb-4">
              <MaterialIcons name="tune" size={24} className="text-primary" />
              <Text className="text-xl font-headline font-bold text-on-surface">
                Preferences
              </Text>
            </View>

            <View className="bg-surface-container-lowest rounded-[24px] p-6 space-y-6">
              <View className="flex-row items-center justify-between mb-4">
                <View>
                  <Text className="text-sm font-bold text-on-surface font-body">
                    Push Notifications
                  </Text>
                  <Text className="text-xs text-outline font-body mt-0.5">
                    Real-time health alerts
                  </Text>
                </View>
                <Switch
                  value={pushEnabled}
                  onValueChange={setPushEnabled}
                  trackColor={{ false: "#dfe3e1", true: "#00612c" }}
                  thumbColor={"#ffffff"}
                />
              </View>

              <View className="flex-row items-center justify-between mb-4">
                <View>
                  <Text className="text-sm font-bold text-on-surface font-body">
                    Critical Alerts Only
                  </Text>
                  <Text className="text-xs text-outline font-body mt-0.5">
                    Silence non-emergency
                  </Text>
                </View>
                <Switch
                  value={criticalOnly}
                  onValueChange={setCriticalOnly}
                  trackColor={{ false: "#dfe3e1", true: "#00612c" }}
                  thumbColor={"#ffffff"}
                />
              </View>

              <View className="flex-row items-center justify-between">
                <View>
                  <Text className="text-sm font-bold text-on-surface font-body">
                    Dark Mode
                  </Text>
                  <Text className="text-xs text-outline font-body mt-0.5">
                    Eco-friendly display
                  </Text>
                </View>
                <Switch
                  value={darkMode}
                  onValueChange={setDarkMode}
                  trackColor={{ false: "#dfe3e1", true: "#00612c" }}
                  thumbColor={"#ffffff"}
                />
              </View>
            </View>
          </View>

          <View className="pt-6 border-t border-surface-container-high mb-10">
            <TouchableOpacity
              onPress={() => router.replace("../../login")}
              className="w-full flex-row items-center justify-center gap-3 px-8 py-4 rounded-full bg-error-container active:opacity-80"
            >
              <MaterialIcons name="logout" size={24} className="text-error" />
              <Text className="text-error font-bold font-body">
                Logout from Account
              </Text>
            </TouchableOpacity>
            <Text className="text-center text-xs text-outline mt-4 font-medium italic font-body">
              Application Version 2.4.0 (Stable Build)
            </Text>
          </View>
        </View>
      </ScrollView>

      <BottomNavBar />
    </View>
  );
}
