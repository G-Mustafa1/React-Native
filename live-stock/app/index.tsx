import { MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import {
  Image,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BottomNavBar } from "../components/BottomNavBar";
import { TopAppBar } from "../components/TopAppBar";
import {
  FAB_BOTTOM_OFFSET,
  SCROLL_BOTTOM_PADDING,
  SCROLL_TOP_OFFSET,
} from "../constants";

export default function MobileDashboard() {
  const insets = useSafeAreaInsets();

  return (
    <View className="flex-1 bg-background">
      <StatusBar
        barStyle="dark-content"
        backgroundColor="transparent"
        translucent
      />

      <TopAppBar />

      <ScrollView
        className="flex-1"
        contentContainerStyle={{
          paddingTop: insets.top + SCROLL_TOP_OFFSET,
          paddingBottom: SCROLL_BOTTOM_PADDING + 30, // space for nav bar and FAB
          paddingHorizontal: 16,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Key Metrics Horizontal Scroll */}
        <View className="mb-8">
          <View className="flex-row items-end justify-between mb-4 px-2">
            <Text className="font-headline font-bold text-xl text-on-background tracking-tight">
              Daily Summary
            </Text>
            <Text className="font-label text-xs text-primary font-semibold">
              Today
            </Text>
          </View>

          <View className="flex-row flex-wrap justify-between gap-y-4">
            {/* Total Bakray Card */}
            <View
              className="w-[48%] bg-surface-container-lowest rounded-xl p-4 border-b-4 border-primary"
              style={{
                elevation: 2,
                shadowColor: "#000",
                shadowOpacity: 0.05,
                shadowRadius: 10,
                shadowOffset: { height: 4, width: 0 },
              }}
            >
              <MaterialIcons
                name="edit"
                size={24}
                className="text-primary mb-2"
              />
              <Text className="text-on-surface-variant text-xs font-medium uppercase tracking-wider mb-1">
                Total Bakray
              </Text>
              <Text className="font-headline font-extrabold text-2xl text-on-surface">
                1,240
              </Text>
            </View>

            {/* Zabah Card */}
            <View
              className="w-[48%] bg-surface-container-lowest rounded-xl p-4 border-b-4 border-secondary"
              style={{
                elevation: 2,
                shadowColor: "#000",
                shadowOpacity: 0.05,
                shadowRadius: 10,
                shadowOffset: { height: 4, width: 0 },
              }}
            >
              <MaterialIcons
                name="content-cut"
                size={24}
                className="text-secondary mb-2"
              />
              <Text className="text-on-surface-variant text-xs font-medium uppercase tracking-wider mb-1">
                Zabah
              </Text>
              <Text className="font-headline font-extrabold text-2xl text-on-surface">
                980
              </Text>
            </View>

            {/* Remaining Card */}
            <View
              className="w-[48%] bg-surface-container-lowest rounded-xl p-4 border-b-4 border-tertiary"
              style={{
                elevation: 2,
                shadowColor: "#000",
                shadowOpacity: 0.05,
                shadowRadius: 10,
                shadowOffset: { height: 4, width: 0 },
              }}
            >
              <MaterialIcons
                name="inventory-2"
                size={24}
                className="text-tertiary mb-2"
              />
              <Text className="text-on-surface-variant text-xs font-medium uppercase tracking-wider mb-1">
                Remaining
              </Text>
              <Text className="font-headline font-extrabold text-2xl text-on-surface">
                260
              </Text>
            </View>

            {/* Total Meat Card */}
            <View
              className="w-[48%] bg-primary rounded-xl p-4 relative overflow-hidden"
              style={{
                elevation: 4,
                shadowColor: "#00612c",
                shadowOpacity: 0.2,
                shadowRadius: 12,
                shadowOffset: { height: 6, width: 0 },
              }}
            >
              <View className="absolute -right-4 -top-4 opacity-10">
                <MaterialIcons name="restaurant" size={80} color="white" />
              </View>
              <MaterialIcons
                name="monitor-weight"
                size={24}
                color="white"
                className="mb-2"
              />
              <Text className="text-primary-fixed-dim text-[10px] font-bold uppercase tracking-wider mb-1">
                Total Meat
              </Text>
              <View className="flex-row items-baseline gap-1">
                <Text className="font-headline font-extrabold text-xl text-white">
                  14.7k
                </Text>
                <Text className="text-[10px] font-bold text-white opacity-80">
                  KG
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Quick Actions & Secondary Metrics (Asymmetric Bento) */}
        <View className="mb-8 space-y-4">
          <Text className="font-headline font-bold text-xl text-on-background tracking-tight px-2 mb-2">
            Operational Insight
          </Text>
          <View className="flex-row flex-wrap justify-between gap-y-3">
            <View className="w-[48%] bg-surface-container-low p-5 rounded-xl justify-between h-32">
              <View className="flex-row justify-between items-start">
                <MaterialIcons
                  name="shopping-bag"
                  size={20}
                  className="text-on-surface-variant"
                />
                <View
                  className="bg-white px-2 py-0.5 rounded-full"
                  style={{ elevation: 1 }}
                >
                  <Text className="text-[10px] font-bold">KHAL</Text>
                </View>
              </View>
              <View>
                <Text className="text-on-surface text-2xl font-headline font-bold">
                  428
                </Text>
                <Text className="text-on-surface-variant text-xs font-medium">
                  Collected Items
                </Text>
              </View>
            </View>

            <View className="w-[48%] bg-surface-container-low p-5 rounded-xl justify-between h-32">
              <View className="flex-row justify-between items-start">
                <MaterialIcons
                  name="takeout-dining"
                  size={20}
                  className="text-on-surface-variant"
                />
                <View
                  className="bg-white px-2 py-0.5 rounded-full"
                  style={{ elevation: 1 }}
                >
                  <Text className="text-[10px] font-bold">PAYE</Text>
                </View>
              </View>
              <View>
                <Text className="text-on-surface text-2xl font-headline font-bold">
                  156
                </Text>
                <Text className="text-on-surface-variant text-xs font-medium">
                  Sets Prepared
                </Text>
              </View>
            </View>

            <View className="w-full bg-secondary-container p-5 rounded-xl flex-row items-center justify-between mt-1">
              <View className="flex-row items-center gap-4 flex-1">
                <View
                  className="w-12 h-12 bg-white rounded-full items-center justify-center"
                  style={{ elevation: 1 }}
                >
                  <MaterialIcons
                    name="storefront"
                    size={24}
                    className="text-secondary"
                  />
                </View>
                <View className="flex-1">
                  <Text className="text-on-secondary-container font-headline font-bold text-lg leading-tight">
                    12 Active Branches
                  </Text>
                  <Text className="text-on-secondary-container opacity-70 text-xs font-medium">
                    Monitoring in real-time
                  </Text>
                </View>
              </View>
              <TouchableOpacity className="bg-on-secondary-container px-4 py-2 rounded-full active:scale-95 ml-2">
                <Text className="text-white text-xs font-bold uppercase tracking-widest">
                  View
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Active Batches List */}
        <View className="mb-8 space-y-3">
          <View className="flex-row items-center justify-between px-2 mb-2">
            <Text className="font-headline font-bold text-xl text-on-background tracking-tight">
              Active Batches
            </Text>
            <TouchableOpacity className="flex-row items-center gap-1 active:opacity-70">
              <Text className="text-primary text-sm font-bold">See All</Text>
              <MaterialIcons
                name="arrow-forward"
                size={16}
                className="text-primary"
              />
            </TouchableOpacity>
          </View>

          {/* Batch 1 */}
          <View
            className="bg-surface-container-lowest p-4 rounded-xl flex-row items-center gap-4 mb-3"
            style={{ elevation: 1 }}
          >
            <View className="w-12 h-12 bg-surface-container rounded-lg items-center justify-center">
              <MaterialIcons
                name="inventory"
                size={24}
                className="text-primary"
              />
            </View>
            <View className="flex-1">
              <View className="flex-row justify-between items-start mb-1">
                <Text className="font-bold text-on-surface font-headline">
                  Batch #LV-8921
                </Text>
                <View className="bg-secondary-container px-2 py-0.5 rounded-full">
                  <Text className="text-on-secondary-container text-[10px] font-bold uppercase">
                    Active
                  </Text>
                </View>
              </View>
              <View className="flex-row items-center gap-1 mt-1">
                <MaterialIcons
                  name="schedule"
                  size={14}
                  className="text-on-surface-variant"
                />
                <Text className="text-on-surface-variant text-xs">
                  Started 2h ago • 45 units
                </Text>
              </View>
            </View>
          </View>

          {/* Batch 2 */}
          <View
            className="bg-surface-container-lowest p-4 rounded-xl flex-row items-center gap-4 mb-3"
            style={{ elevation: 1 }}
          >
            <View className="w-12 h-12 bg-surface-container rounded-lg items-center justify-center">
              <MaterialIcons
                name="inventory"
                size={24}
                className="text-tertiary"
              />
            </View>
            <View className="flex-1">
              <View className="flex-row justify-between items-start mb-1">
                <Text className="font-bold text-on-surface font-headline">
                  Batch #LV-8920
                </Text>
                <View className="bg-surface-variant px-2 py-0.5 rounded-full">
                  <Text className="text-on-surface-variant text-[10px] font-bold uppercase">
                    Partial
                  </Text>
                </View>
              </View>
              <View className="flex-row items-center gap-1 mt-1">
                <MaterialIcons
                  name="schedule"
                  size={14}
                  className="text-on-surface-variant"
                />
                <Text className="text-on-surface-variant text-xs">
                  Started 5h ago • 120 units
                </Text>
              </View>
            </View>
          </View>

          {/* Batch 3 */}
          <View
            className="bg-surface-container-lowest p-4 rounded-xl flex-row items-center gap-4"
            style={{ elevation: 1 }}
          >
            <View className="w-12 h-12 bg-surface-container rounded-lg items-center justify-center">
              <MaterialIcons
                name="check-circle"
                size={24}
                className="text-secondary"
              />
            </View>
            <View className="flex-1">
              <View className="flex-row justify-between items-start mb-1">
                <Text className="font-bold text-on-surface font-headline">
                  Batch #LV-8919
                </Text>
                <View className="bg-primary/10 px-2 py-0.5 rounded-full">
                  <Text className="text-primary text-[10px] font-bold uppercase">
                    Completed
                  </Text>
                </View>
              </View>
              <View className="flex-row items-center gap-1 mt-1">
                <MaterialIcons
                  name="history"
                  size={14}
                  className="text-on-surface-variant"
                />
                <Text className="text-on-surface-variant text-xs">
                  Yesterday • 200 units
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Visual Anchor (Purely Aesthetic) */}
        <View className="rounded-2xl overflow-hidden h-40 relative">
          <Image
            source={{
              uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuBIkZfNRsOcKMOaUcdnplSawhlMIfjQ6IyRfQ1J5w2tvIcRHQlRZ-2M60iXuwL1SuvOCgQ3RIUYSXyEX81cIQetEQYETXNe5NgDYTh2_TEUfUGsQtN7C8mYU3aDqsdtsAzm3oH21_cQC-mro1ll7Y_qEd8c87u7HMO8x0VMXGMe-pbVKKwLFMf10PXC6xdavHuLof2CZhPtteXi4cjg-dXLbKDA4IEN_LQXCIZhBXQnpoculAnuurc4YX_zSTUWCUxqkM_2ATdtses",
            }}
            className="w-full h-full object-cover"
          />
          <View className="absolute inset-0 bg-black/40 justify-end p-6">
            <Text className="text-white font-headline font-bold text-lg">
              Herd Welfare Status
            </Text>
            <Text className="text-white/80 text-xs">
              All sensors reporting optimal vitals
            </Text>
          </View>
        </View>
      </ScrollView>

      <BottomNavBar />

      {/* Contextual FAB */}
      <TouchableOpacity
        className="absolute right-6 bg-[#007d3a] rounded-full items-center justify-center active:scale-95 shadow-2xl z-40"
        style={{
          width: 60,
          height: 60,
          bottom: insets.bottom + FAB_BOTTOM_OFFSET,
          elevation: 8,
          shadowColor: "#007d3a",
          shadowOpacity: 0.4,
          shadowRadius: 8,
          shadowOffset: { width: 0, height: 4 },
          borderRadius: 30,
          overflow: "hidden",
        }}
        onPress={() => router.push("/batches/add")}
      >
        <MaterialIcons name="add" size={32} color="#ffffff" />
      </TouchableOpacity>
    </View>
  );
}
