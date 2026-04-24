import { MaterialIcons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React from "react";
import {
  Image,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BottomNavBar } from "../../components/BottomNavBar";
import { TopAppBar } from "../../components/TopAppBar";
import { SCROLL_TOP_OFFSET, SCROLL_BOTTOM_PADDING } from '../../constants';

export default function ReportsDashboardScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View className="flex-1 bg-background">
      {/* TopAppBar */}
   <TopAppBar />

      <ScrollView
        contentContainerStyle={{
          paddingTop: insets.top + SCROLL_TOP_OFFSET,
          paddingBottom: SCROLL_BOTTOM_PADDING,
          paddingHorizontal: 24,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Page Headline */}
        <View className="mb-8 mt-4">
          <Text className="text-3xl font-headline font-extrabold tracking-tight text-primary">
            Operations Report
          </Text>
          <Text className="text-on-surface-variant font-body mt-1">
            Live data from regional hubs
          </Text>
        </View>

        {/* Summary Cards Grid */}
        <View className="flex-row flex-wrap justify-between gap-y-4 mb-10">
          <View
            className="w-[48%] bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/10"
            style={{
              elevation: 2,
              shadowColor: "#000",
              shadowOpacity: 0.02,
              shadowRadius: 32,
              shadowOffset: { height: 8, width: 0 },
            }}
          >
            <MaterialIcons
              name="pets"
              size={24}
              className="text-primary mb-3"
            />
            <Text className="text-on-surface-variant font-body text-[10px] uppercase tracking-wider font-semibold mb-1">
              Total Animals
            </Text>
            <Text className="text-2xl font-headline font-bold text-on-surface">
              1,482
            </Text>
          </View>
          <View
            className="w-[48%] bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/10"
            style={{
              elevation: 2,
              shadowColor: "#000",
              shadowOpacity: 0.02,
              shadowRadius: 32,
              shadowOffset: { height: 8, width: 0 },
            }}
          >
            <MaterialIcons
              name="task-alt"
              size={24}
              className="text-primary mb-3"
            />
            <Text className="text-on-surface-variant font-body text-[10px] uppercase tracking-wider font-semibold mb-1">
              Completion %
            </Text>
            <Text className="text-2xl font-headline font-bold text-on-surface">
              68.4%
            </Text>
          </View>
          <View
            className="w-[48%] bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/10"
            style={{
              elevation: 2,
              shadowColor: "#000",
              shadowOpacity: 0.02,
              shadowRadius: 32,
              shadowOffset: { height: 8, width: 0 },
            }}
          >
            <MaterialIcons
              name="restaurant"
              size={24}
              className="text-primary mb-3"
            />
            <Text className="text-on-surface-variant font-body text-[10px] uppercase tracking-wider font-semibold mb-1">
              Total Meat
            </Text>
            <Text className="text-2xl font-headline font-bold text-on-surface">
              42.5k <Text className="text-sm font-medium font-body">kg</Text>
            </Text>
          </View>
          <View
            className="w-[48%] bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/10"
            style={{
              elevation: 2,
              shadowColor: "#000",
              shadowOpacity: 0.02,
              shadowRadius: 32,
              shadowOffset: { height: 8, width: 0 },
            }}
          >
            <MaterialIcons
              name="layers"
              size={24}
              className="text-primary mb-3"
            />
            <Text className="text-on-surface-variant font-body text-[10px] uppercase tracking-wider font-semibold mb-1">
              Total Skins
            </Text>
            <Text className="text-2xl font-headline font-bold text-on-surface">
              1,012
            </Text>
          </View>
        </View>

        {/* Slaughter Progress Section */}
        <View className="mb-10">
          <Text className="text-xl font-headline font-bold text-on-surface mb-5">
            Slaughter Progress
          </Text>
          <View className="space-y-6 bg-surface-container-low p-6 rounded-3xl">
            <View className="mb-6">
              <View className="flex-row justify-between items-center mb-2">
                <Text className="font-body font-semibold text-on-surface">
                  Central Hub (Karachi)
                </Text>
                <Text className="text-primary font-headline font-bold">
                  82%
                </Text>
              </View>
              <View className="h-3 w-full bg-surface-container-highest rounded-full overflow-hidden">
                <LinearGradient
                  colors={["#00612c", "#007d3a"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  className="h-full rounded-full"
                  style={{ width: "82%" }}
                />
              </View>
            </View>

            <View className="mb-6">
              <View className="flex-row justify-between items-center mb-2">
                <Text className="font-body font-semibold text-on-surface">
                  East Zone (Lahore)
                </Text>
                <Text className="text-primary font-headline font-bold">
                  45%
                </Text>
              </View>
              <View className="h-3 w-full bg-surface-container-highest rounded-full overflow-hidden">
                <LinearGradient
                  colors={["#00612c", "#007d3a"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  className="h-full rounded-full"
                  style={{ width: "45%" }}
                />
              </View>
            </View>

            <View className="mb-6">
              <View className="flex-row justify-between items-center mb-2">
                <Text className="font-body font-semibold text-on-surface">
                  North Branch (Islamabad)
                </Text>
                <Text className="text-primary font-headline font-bold">
                  94%
                </Text>
              </View>
              <View className="h-3 w-full bg-surface-container-highest rounded-full overflow-hidden">
                <LinearGradient
                  colors={["#00612c", "#007d3a"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  className="h-full rounded-full"
                  style={{ width: "94%" }}
                />
              </View>
            </View>

            <View>
              <View className="flex-row justify-between items-center mb-2">
                <Text className="font-body font-semibold text-on-surface">
                  South Coast (Faisalabad)
                </Text>
                <Text className="text-primary font-headline font-bold">
                  58%
                </Text>
              </View>
              <View className="h-3 w-full bg-surface-container-highest rounded-full overflow-hidden">
                <LinearGradient
                  colors={["#00612c", "#007d3a"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  className="h-full rounded-full"
                  style={{ width: "58%" }}
                />
              </View>
            </View>
          </View>
        </View>

        {/* Detailed Branch Analysis Cards */}
        <View className="mb-10 space-y-4">
          <Text className="text-xl font-headline font-bold text-on-surface mb-1">
            Detailed Branch Analysis
          </Text>

          {/* Branch Card 1 */}
          <View
            className="bg-surface-container-lowest p-6 rounded-3xl mt-4"
            style={{
              elevation: 2,
              shadowColor: "#000",
              shadowOpacity: 0.02,
              shadowRadius: 32,
              shadowOffset: { height: 8, width: 0 },
            }}
          >
            <View className="flex-row justify-between items-start mb-6">
              <View>
                <Text className="font-headline font-bold text-lg text-on-surface">
                  Central Hub
                </Text>
                <Text className="text-[10px] font-body text-outline uppercase tracking-widest font-bold mt-1">
                  Karachi Division
                </Text>
              </View>
              <View className="bg-secondary-container rounded-full px-3 py-1">
                <Text className="text-on-secondary-container text-[10px] font-bold uppercase font-body">
                  Operational
                </Text>
              </View>
            </View>
            <View className="flex-row flex-wrap justify-between gap-y-6">
              <View className="w-[30%]">
                <Text className="text-[10px] text-outline uppercase tracking-wider font-bold mb-1 font-body">
                  Assigned
                </Text>
                <Text className="font-headline font-bold text-on-surface">
                  450
                </Text>
              </View>
              <View className="w-[30%]">
                <Text className="text-[10px] text-outline uppercase tracking-wider font-bold mb-1 font-body">
                  Slaughtered
                </Text>
                <Text className="font-headline font-bold text-primary">
                  369
                </Text>
              </View>
              <View className="w-[30%]">
                <Text className="text-[10px] text-outline uppercase tracking-wider font-bold mb-1 font-body">
                  Remaining
                </Text>
                <Text className="font-headline font-bold text-on-surface">
                  81
                </Text>
              </View>
              <View className="w-[30%]">
                <Text className="text-[10px] text-outline uppercase tracking-wider font-bold mb-1 font-body">
                  Meat (KG)
                </Text>
                <Text className="font-headline font-bold text-on-surface">
                  12,400
                </Text>
              </View>
              <View className="w-[30%]">
                <Text className="text-[10px] text-outline uppercase tracking-wider font-bold mb-1 font-body">
                  Skins
                </Text>
                <Text className="font-headline font-bold text-on-surface">
                  360
                </Text>
              </View>
              <View className="w-[30%]">
                <Text className="text-[10px] text-outline uppercase tracking-wider font-bold mb-1 font-body">
                  Paye
                </Text>
                <Text className="font-headline font-bold text-on-surface">
                  1,476
                </Text>
              </View>
            </View>
          </View>

          {/* Branch Card 2 */}
          <View
            className="bg-surface-container-lowest p-6 rounded-3xl mt-4"
            style={{
              elevation: 2,
              shadowColor: "#000",
              shadowOpacity: 0.02,
              shadowRadius: 32,
              shadowOffset: { height: 8, width: 0 },
            }}
          >
            <View className="flex-row justify-between items-start mb-6">
              <View>
                <Text className="font-headline font-bold text-lg text-on-surface">
                  North Branch
                </Text>
                <Text className="text-[10px] font-body text-outline uppercase tracking-widest font-bold mt-1">
                  Islamabad Sector
                </Text>
              </View>
              <View className="bg-secondary-container rounded-full px-3 py-1">
                <Text className="text-on-secondary-container text-[10px] font-bold uppercase font-body">
                  Peak Performance
                </Text>
              </View>
            </View>
            <View className="flex-row flex-wrap justify-between gap-y-6">
              <View className="w-[30%]">
                <Text className="text-[10px] text-outline uppercase tracking-wider font-bold mb-1 font-body">
                  Assigned
                </Text>
                <Text className="font-headline font-bold text-on-surface">
                  320
                </Text>
              </View>
              <View className="w-[30%]">
                <Text className="text-[10px] text-outline uppercase tracking-wider font-bold mb-1 font-body">
                  Slaughtered
                </Text>
                <Text className="font-headline font-bold text-primary">
                  301
                </Text>
              </View>
              <View className="w-[30%]">
                <Text className="text-[10px] text-outline uppercase tracking-wider font-bold mb-1 font-body">
                  Remaining
                </Text>
                <Text className="font-headline font-bold text-on-surface">
                  19
                </Text>
              </View>
              <View className="w-[30%]">
                <Text className="text-[10px] text-outline uppercase tracking-wider font-bold mb-1 font-body">
                  Meat (KG)
                </Text>
                <Text className="font-headline font-bold text-on-surface">
                  9,820
                </Text>
              </View>
              <View className="w-[30%]">
                <Text className="text-[10px] text-outline uppercase tracking-wider font-bold mb-1 font-body">
                  Skins
                </Text>
                <Text className="font-headline font-bold text-on-surface">
                  298
                </Text>
              </View>
              <View className="w-[30%]">
                <Text className="text-[10px] text-outline uppercase tracking-wider font-bold mb-1 font-body">
                  Paye
                </Text>
                <Text className="font-headline font-bold text-on-surface">
                  1,204
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      <BottomNavBar />
    </View>
  );
}
