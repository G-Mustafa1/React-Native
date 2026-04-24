import { MaterialIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React from "react";
import {
    ScrollView,
    Text,
    TouchableOpacity,
    View
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BottomNavBar } from "../../components/BottomNavBar";
import { TopAppBar } from "../../components/TopAppBar";
import {
    FAB_BOTTOM_OFFSET,
    SCROLL_BOTTOM_PADDING,
    SCROLL_TOP_OFFSET,
} from "../../constants";

export default function AllocationHistoryScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View className="flex-1 bg-background">
      <TopAppBar />

      <ScrollView
        contentContainerStyle={{
          paddingTop: insets.top + SCROLL_TOP_OFFSET,
          paddingBottom: SCROLL_BOTTOM_PADDING + 30,
          paddingHorizontal: 20,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header & Greeting */}
        <View className="mt-4 mb-8">
          <Text className="font-headline text-3xl font-extrabold text-on-surface tracking-tight leading-tight">
            Allocations
          </Text>
          <Text className="font-body text-outline text-sm mt-1">
            Manage livestock distribution across your branch network.
          </Text>
        </View>

        {/* Filter Chips Section */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="mb-8 -mx-6 px-6"
        >
          <TouchableOpacity
            className="px-5 py-2.5 rounded-full bg-primary flex-row items-center gap-2 mr-3"
            style={{ elevation: 2 }}
          >
            <Text className="text-on-primary font-bold text-sm font-body">
              All Active Batches
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            className="px-5 py-2.5 rounded-full bg-surface-container-lowest flex-row items-center gap-2 mr-3"
            style={{ elevation: 1 }}
          >
            <Text className="text-on-surface-variant font-bold text-sm font-body">
              All Branch Locations
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            className="px-5 py-2.5 rounded-full bg-surface-container-lowest flex-row items-center gap-2 border border-outline-variant/20 mr-6"
            style={{ elevation: 1 }}
          >
            <Text className="text-on-surface-variant font-bold text-sm font-body">
              Status: All
            </Text>
            <MaterialIcons
              name="expand-more"
              size={16}
              className="text-on-surface-variant"
            />
          </TouchableOpacity>
        </ScrollView>

        {/* Allocation Cards List */}
        <View className="space-y-4">
          {/* Card 1: Received */}
          <TouchableOpacity
            className="bg-surface-container-lowest rounded-xl p-5 mb-4"
            activeOpacity={0.9}
            style={{
              elevation: 2,
              shadowColor: "#000",
              shadowOpacity: 0.04,
              shadowRadius: 8,
              shadowOffset: { height: 4, width: 0 },
            }}
          >
            <View className="flex-row justify-between items-start mb-4">
              <View>
                <Text className="font-body text-[10px] uppercase tracking-widest text-outline font-bold">
                  ALC-4829
                </Text>
                <Text className="font-headline font-bold text-lg text-on-surface">
                  Batch: Merino Alpha
                </Text>
              </View>
              <View className="bg-secondary-container px-3 py-1 rounded-full">
                <Text className="text-[#364c3d] text-[10px] font-bold uppercase tracking-wider font-body">
                  Received
                </Text>
              </View>
            </View>
            <View className="flex-row items-center gap-2 mb-6">
              <MaterialIcons name="hub" size={20} className="text-outline" />
              <Text className="font-body text-sm text-on-surface-variant">
                North Highlands Hub
              </Text>
            </View>
            <View className="flex-row items-end justify-between bg-surface-container-low rounded-xl p-4">
              <View>
                <Text className="font-body text-[10px] uppercase text-outline mb-1 font-bold">
                  Distribution
                </Text>
                <View className="flex-row items-baseline gap-1">
                  <Text className="text-2xl font-headline font-extrabold text-primary">
                    120
                  </Text>
                  <Text className="text-outline text-xs font-body">
                    / 120 Units
                  </Text>
                </View>
              </View>
              <View className="w-16 h-1.5 bg-primary rounded-full mb-2" />
            </View>
          </TouchableOpacity>

          {/* Card 2: Partial */}
          <TouchableOpacity
            className="bg-surface-container-lowest rounded-xl p-5 mb-4"
            activeOpacity={0.9}
            style={{
              elevation: 2,
              shadowColor: "#000",
              shadowOpacity: 0.04,
              shadowRadius: 8,
              shadowOffset: { height: 4, width: 0 },
            }}
          >
            <View className="flex-row justify-between items-start mb-4">
              <View>
                <Text className="font-body text-[10px] uppercase tracking-widest text-outline font-bold">
                  ALC-4901
                </Text>
                <Text className="font-headline font-bold text-lg text-on-surface">
                  Batch: Angus Beef
                </Text>
              </View>
              <View className="bg-error-container px-3 py-1 rounded-full">
                <Text className="text-on-error-container text-[10px] font-bold uppercase tracking-wider font-body">
                  Partial
                </Text>
              </View>
            </View>
            <View className="flex-row items-center gap-2 mb-6">
              <MaterialIcons name="hub" size={20} className="text-outline" />
              <Text className="font-body text-sm text-on-surface-variant">
                Central Valley Branch
              </Text>
            </View>
            <View className="flex-row items-end justify-between bg-surface-container-low rounded-xl p-4">
              <View>
                <Text className="font-body text-[10px] uppercase text-outline mb-1 font-bold">
                  Distribution
                </Text>
                <View className="flex-row items-baseline gap-1">
                  <Text className="text-2xl font-headline font-extrabold text-on-surface">
                    45
                  </Text>
                  <Text className="text-outline text-xs font-body">
                    / 50 Units
                  </Text>
                </View>
              </View>
              <View className="w-16 h-1.5 bg-outline-variant rounded-full mb-2 overflow-hidden flex-row">
                <View className="w-4/5 h-full bg-error rounded-full" />
              </View>
            </View>
          </TouchableOpacity>

          {/* Card 3: Pending */}
          <TouchableOpacity
            className="bg-surface-container-lowest rounded-xl p-5 border-l-4 border-l-primary"
            activeOpacity={0.9}
            style={{
              elevation: 2,
              shadowColor: "#000",
              shadowOpacity: 0.04,
              shadowRadius: 8,
              shadowOffset: { height: 4, width: 0 },
            }}
          >
            <View className="flex-row justify-between items-start mb-4">
              <View>
                <Text className="font-body text-[10px] uppercase tracking-widest text-outline font-bold">
                  ALC-5012
                </Text>
                <Text className="font-headline font-bold text-lg text-on-surface">
                  Batch: Jersey Dairy
                </Text>
              </View>
              <View className="bg-surface-variant px-3 py-1 rounded-full">
                <Text className="text-on-surface-variant text-[10px] font-bold uppercase tracking-wider font-body">
                  Pending
                </Text>
              </View>
            </View>
            <View className="flex-row items-center gap-2 mb-6">
              <MaterialIcons name="hub" size={20} className="text-outline" />
              <Text className="font-body text-sm text-on-surface-variant">
                East Coast Station
              </Text>
            </View>
            <View className="flex-row items-end justify-between bg-surface-container-low rounded-xl p-4">
              <View>
                <Text className="font-body text-[10px] uppercase text-outline mb-1 font-bold">
                  Distribution
                </Text>
                <View className="flex-row items-baseline gap-1">
                  <Text className="text-2xl font-headline font-extrabold text-on-surface-variant">
                    0
                  </Text>
                  <Text className="text-outline text-xs font-body">
                    / 85 Units
                  </Text>
                </View>
              </View>
              <View className="w-16 h-1.5 bg-outline-variant/30 rounded-full mb-2" />
            </View>
          </TouchableOpacity>
        </View>

        {/* Summary Section */}
        <View className="mt-12 mb-8">
          <Text className="font-headline text-lg font-bold text-on-surface mb-4">
            Insights Summary
          </Text>
          <View className="flex-row flex-wrap justify-between gap-y-4">
            <View className="w-full bg-[#d0e9d4] p-6 rounded-[2rem] min-h-[140px] justify-between mb-2 flex-row items-center">
              <MaterialIcons
                name="check-circle"
                size={48}
                className="text-primary"
              />
              <View className="items-end">
                <Text className="text-4xl font-headline font-extrabold text-primary leading-none">
                  94%
                </Text>
                <Text className="text-[10px] font-body uppercase font-bold text-[#364c3d] mt-1 tracking-wider">
                  Fulfillment
                </Text>
              </View>
            </View>

            <View className="w-[48%] bg-surface-container-high p-6 rounded-[2rem] min-h-[140px] justify-between">
              <MaterialIcons
                name="local-shipping"
                size={32}
                className="text-on-surface mb-4"
              />
              <View>
                <Text className="text-3xl font-headline font-extrabold text-on-surface leading-none">
                  12
                </Text>
                <Text className="text-[10px] font-body uppercase font-bold text-on-surface-variant mt-1 tracking-wider">
                  In Transit
                </Text>
              </View>
            </View>

            <View className="w-[48%] bg-error-container p-6 rounded-[2rem] min-h-[140px] justify-between">
              <MaterialIcons
                name="report"
                size={32}
                className="text-error mb-4"
              />
              <View>
                <Text className="text-3xl font-headline font-extrabold text-error leading-none">
                  3
                </Text>
                <Text className="text-[10px] font-body uppercase font-bold text-on-error-container mt-1 tracking-wider">
                  Discrepancies
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* FAB: Create Allocation */}
      <TouchableOpacity
        className="absolute w-14 h-14 rounded-full justify-center items-center overflow-hidden z-40 active:scale-90 transition-transform"
        style={{
          bottom: insets.bottom + FAB_BOTTOM_OFFSET,
          right: 24,
          elevation: 8,
          shadowColor: "#00612c",
          shadowOpacity: 0.3,
          shadowRadius: 12,
          shadowOffset: { height: 6, width: 0 },
        }}
        onPress={() => router.push("/branches")}
      >
        <LinearGradient
          colors={["#00612c", "#007d3a"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          className="w-full h-full items-center justify-center"
          style={{ borderRadius: 28 }}
        >
          <MaterialIcons name="add" size={32} color="white" />
        </LinearGradient>
      </TouchableOpacity>

      <BottomNavBar />
    </View>
  );
}
