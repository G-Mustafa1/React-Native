import { MaterialIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Image,
  ScrollView,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BottomNavBar } from "../../../components/BottomNavBar";
import { TopAppBar } from "../../../components/TopAppBar";
import {
  DEFAULT_AVATAR_URL,
  FAB_BOTTOM_OFFSET,
  SCROLL_BOTTOM_PADDING,
  SCROLL_TOP_OFFSET,
} from "../../../constants";

export default function UserManagementScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [activeTab, setActiveTab] = useState("All");
  const [jamesActive, setJamesActive] = useState(true);
  const [sarahActive, setSarahActive] = useState(true);
  const [robertActive, setRobertActive] = useState(false);

  return (
    <View className="flex-1 bg-background relative">
      {/* Use shared TopAppBar */}
      <TopAppBar label="User Management" showBack />

      <ScrollView
        contentContainerStyle={{
          paddingTop: insets.top + SCROLL_TOP_OFFSET,
          paddingBottom: SCROLL_BOTTOM_PADDING + 20,
          paddingHorizontal: 24,
        }}
        showsVerticalScrollIndicator={false}
      >
        <View className="pt-4">
          {/* Search Section */}
          <View className="mb-6 h-14 bg-surface-container-low rounded-xl flex-row items-center px-4">
            <MaterialIcons name="search" size={24} className="text-outline" />
            <TextInput
              className="flex-1 ml-3 text-on-surface font-body h-full"
              placeholder="Search team members..."
              placeholderTextColor="#6f7a6e"
            />
          </View>

          {/* Filter Chips Section */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="mb-8 -mx-6 px-6"
          >
            {["All", "Admin", "Manager", "Staff"].map((tab) => (
              <TouchableOpacity
                key={tab}
                onPress={() => setActiveTab(tab)}
                className={`px-5 py-2 rounded-full mr-2 ${activeTab === tab ? "bg-primary" : "bg-surface-container-high"}`}
              >
                <Text
                  className={`${activeTab === tab ? "text-on-primary font-semibold" : "text-on-surface-variant font-medium"} text-sm font-body`}
                >
                  {tab}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Dashboard Stats Grid */}
          <View className="flex-row gap-4 mb-8">
            <View className="flex-1 p-5 rounded-[1.5rem] bg-secondary-container justify-between min-h-[140px]">
              <MaterialIcons name="group" size={32} className="text-primary" />
              <View className="mt-4">
                <Text className="text-3xl font-extrabold text-primary font-headline">
                  24
                </Text>
                <Text className="text-xs font-semibold text-on-secondary-container/70 uppercase tracking-widest font-body mt-1">
                  Active Staff
                </Text>
              </View>
            </View>
            <View
              className="flex-1 p-5 rounded-[1.5rem] bg-surface-container-lowest justify-between min-h-[140px]"
              style={{
                elevation: 2,
                shadowColor: "#000",
                shadowOpacity: 0.04,
                shadowRadius: 8,
                shadowOffset: { height: 4, width: 0 },
              }}
            >
              <MaterialIcons
                name="history"
                size={32}
                className="text-outline"
              />
              <View className="mt-4">
                <Text className="text-3xl font-extrabold text-on-surface font-headline">
                  02
                </Text>
                <Text className="text-xs font-semibold text-outline uppercase tracking-widest font-body mt-1">
                  Pending
                </Text>
              </View>
            </View>
          </View>

          {/* User Cards List */}
          <View className="space-y-4">
            {/* ── Card 1: James Dalton ── */}
            <TouchableOpacity
              activeOpacity={0.93}
              onPress={() => router.push("/(admin)/users/1")}
              className="p-5 rounded-[1.5rem] bg-surface-container-lowest mb-4"
              style={{
                elevation: 2,
                shadowColor: "#000",
                shadowOpacity: 0.02,
                shadowRadius: 24,
                shadowOffset: { height: 4, width: 0 },
              }}
            >
              <View className="flex-row items-center justify-between mb-4">
                <View className="flex-row items-center gap-4 flex-1">
                  <View className="w-12 h-12 rounded-2xl bg-primary-container items-center justify-center">
                    <Text className="text-on-primary font-bold text-lg">
                      JD
                    </Text>
                  </View>
                  <View className="flex-1">
                    <Text className="font-bold text-on-surface font-body text-base">
                      James Dalton
                    </Text>
                    <Text className="text-sm text-outline font-body">
                      james.d@verdanttrace.com
                    </Text>
                  </View>
                </View>
                <View className="flex-row items-center gap-2">
                  <TouchableOpacity
                    onPress={() => router.push("/(admin)/users/1")}
                    className="w-8 h-8 rounded-xl bg-secondary-container items-center justify-center"
                  >
                    <MaterialIcons name="edit" size={16} color="#00612c" />
                  </TouchableOpacity>
                  <Switch
                    value={jamesActive}
                    onValueChange={setJamesActive}
                    trackColor={{ false: "#e5e9e6", true: "#007d3a" }}
                    thumbColor={"#ffffff"}
                  />
                </View>
              </View>
              <View className="flex-row items-center justify-between pt-2 border-t border-surface-container-high/50">
                <View className="flex-row items-center gap-2">
                  <View className="px-3 py-1 rounded-full bg-tertiary-fixed">
                    <Text className="text-on-tertiary-fixed text-[10px] font-extrabold uppercase tracking-wider font-body">
                      Admin
                    </Text>
                  </View>
                  <View className="flex-row items-center gap-1.5 ml-2">
                    <View className="w-2 h-2 rounded-full bg-primary-container" />
                    <Text className="text-xs font-medium text-on-surface-variant font-body">
                      Active
                    </Text>
                  </View>
                </View>
                <Text className="text-[10px] text-outline font-medium font-body">
                  Last login: 2m ago
                </Text>
              </View>
            </TouchableOpacity>

            {/* ── Card 2: Sarah Miller ── */}
            <TouchableOpacity
              activeOpacity={0.93}
              onPress={() => router.push("/(admin)/users/2")}
              className="p-5 rounded-[1.5rem] bg-surface-container-lowest mb-4"
              style={{
                elevation: 2,
                shadowColor: "#000",
                shadowOpacity: 0.02,
                shadowRadius: 24,
                shadowOffset: { height: 4, width: 0 },
              }}
            >
              <View className="flex-row items-center justify-between mb-4">
                <View className="flex-row items-center gap-4 flex-1">
                  <View className="w-12 h-12 rounded-2xl overflow-hidden bg-surface-container">
                    <Image
                      source={{
                        uri: DEFAULT_AVATAR_URL,
                      }}
                      className="w-full h-full object-cover"
                    />
                  </View>
                  <View className="flex-1">
                    <Text className="font-bold text-on-surface font-body text-base">
                      Sarah Miller
                    </Text>
                    <Text className="text-sm text-outline font-body">
                      s.miller@verdanttrace.com
                    </Text>
                  </View>
                </View>
                <View className="flex-row items-center gap-2">
                  <TouchableOpacity
                    onPress={() => router.push("/(admin)/users/2")}
                    className="w-8 h-8 rounded-xl bg-secondary-container items-center justify-center"
                  >
                    <MaterialIcons name="edit" size={16} color="#00612c" />
                  </TouchableOpacity>
                  <Switch
                    value={sarahActive}
                    onValueChange={setSarahActive}
                    trackColor={{ false: "#e5e9e6", true: "#007d3a" }}
                    thumbColor={"#ffffff"}
                  />
                </View>
              </View>
              <View className="flex-row items-center justify-between pt-2 border-t border-surface-container-high/50">
                <View className="flex-row items-center gap-2">
                  <View className="px-3 py-1 rounded-full bg-secondary-container">
                    <Text className="text-on-secondary-container text-[10px] font-extrabold uppercase tracking-wider font-body">
                      Manager
                    </Text>
                  </View>
                  <View className="flex-row items-center gap-1.5 ml-2">
                    <View className="w-2 h-2 rounded-full bg-primary-container" />
                    <Text className="text-xs font-medium text-on-surface-variant font-body">
                      Active
                    </Text>
                  </View>
                </View>
                <Text className="text-[10px] text-outline font-medium font-body">
                  Last login: 1h ago
                </Text>
              </View>
            </TouchableOpacity>

            {/* ── Card 3: Robert King ── */}
            <TouchableOpacity
              activeOpacity={0.93}
              onPress={() => router.push("/(admin)/users/3")}
              className={`p-5 rounded-[1.5rem] bg-surface-container-lowest ${!robertActive ? "opacity-80" : ""}`}
              style={{
                elevation: 2,
                shadowColor: "#000",
                shadowOpacity: 0.02,
                shadowRadius: 24,
                shadowOffset: { height: 4, width: 0 },
              }}
            >
              <View className="flex-row items-center justify-between mb-4">
                <View className="flex-row items-center gap-4 flex-1">
                  <View className="w-12 h-12 rounded-2xl bg-surface-dim items-center justify-center">
                    <Text className="text-outline font-bold text-lg">RK</Text>
                  </View>
                  <View className="flex-1">
                    <Text className="font-bold text-on-surface font-body text-base">
                      Robert King
                    </Text>
                    <Text className="text-sm text-outline font-body">
                      r.king@verdanttrace.com
                    </Text>
                  </View>
                </View>
                <View className="flex-row items-center gap-2">
                  <TouchableOpacity
                    onPress={() => router.push("/(admin)/users/3")}
                    className="w-8 h-8 rounded-xl bg-secondary-container items-center justify-center"
                  >
                    <MaterialIcons name="edit" size={16} color="#00612c" />
                  </TouchableOpacity>
                  <Switch
                    value={robertActive}
                    onValueChange={setRobertActive}
                    trackColor={{ false: "#e5e9e6", true: "#007d3a" }}
                    thumbColor={"#ffffff"}
                  />
                </View>
              </View>
              <View className="flex-row items-center justify-between pt-2 border-t border-surface-container-high/50">
                <View className="flex-row items-center gap-2">
                  <View className="px-3 py-1 rounded-full bg-surface-container-high">
                    <Text className="text-on-surface-variant text-[10px] font-extrabold uppercase tracking-wider font-body">
                      Staff
                    </Text>
                  </View>
                  <View className="flex-row items-center gap-1.5 ml-2">
                    <View className="w-2 h-2 rounded-full bg-outline-variant" />
                    <Text className="text-xs font-medium text-outline font-body">
                      Inactive
                    </Text>
                  </View>
                </View>
                <Text className="text-[10px] text-outline font-medium font-body">
                  Last login: 4 days ago
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity
        className="absolute w-14 h-14 rounded-full justify-center items-center z-40 active:scale-95 transition-transform"
        style={{
          bottom: insets.bottom + FAB_BOTTOM_OFFSET,
          right: 24,
          elevation: 8,
          shadowColor: "#007d3a",
          shadowOpacity: 0.3,
          shadowRadius: 12,
          shadowOffset: { height: 6, width: 0 },
          overflow: "hidden",
          borderRadius: 28,
        }}
        onPress={() => router.push("/(admin)/users/add")}
      >
        <LinearGradient
          colors={["#007d3a", "#00612c"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          className="w-full h-full items-center justify-center rounded-full"
          style={{ borderRadius: 28 }}
        >
          <MaterialIcons name="add" size={32} color="white" />
        </LinearGradient>
      </TouchableOpacity>

      <BottomNavBar />
    </View>
  );
}
