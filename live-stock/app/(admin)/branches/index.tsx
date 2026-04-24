import { TopAppBar } from "@/components/TopAppBar";
import { MaterialIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BottomNavBar } from "../../../components/BottomNavBar";
import { SCROLL_TOP_OFFSET } from "../../../constants";

export default function BranchAllocationScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [gulshan, setGulshan] = useState("100");
  const [korangi, setKorangi] = useState("200");
  const [nazimabad, setNazimabad] = useState("0");

  const totalAvailable = 450;
  const totalAllocated =
    parseInt(gulshan || "0", 10) +
    parseInt(korangi || "0", 10) +
    parseInt(nazimabad || "0", 10);
  const remaining = totalAvailable - totalAllocated;

  const renderSlider = (value: string) => {
    const num = parseInt(value || "0", 10);
    const percentage = Math.min(100, Math.max(0, (num / totalAvailable) * 100));
    return (
      <View className="w-full h-2 bg-surface-container-low rounded-lg mt-4 overflow-hidden relative">
        <View
          className="absolute left-0 top-0 bottom-0 bg-primary"
          style={{ width: `${percentage}%` }}
        />
      </View>
    );
  };

  return (
    <View className="flex-1 bg-background">
      {/* TopAppBar */}
      <TopAppBar />
      <ScrollView
        contentContainerStyle={{
          paddingTop: insets.top + SCROLL_TOP_OFFSET,
          paddingBottom: 150,
          paddingHorizontal: 24,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Section */}
        <View className="mb-6">
          <Text className="text-secondary font-label font-semibold text-xs uppercase tracking-widest mb-1">
            Inventory Logistics
          </Text>
          <Text className="text-3xl font-headline font-extrabold text-on-surface tracking-tight leading-tight">
            Branch Allocation
          </Text>
        </View>

        {/* Quick Link to Branch List */}
        <TouchableOpacity
          onPress={() => router.push("/(admin)/branches/list")}
          className="flex-row items-center justify-between bg-white rounded-2xl p-4 mb-6 border border-primary/10 active:scale-95"
          style={{
            elevation: 2,
            shadowColor: "#000",
            shadowOpacity: 0.05,
            shadowRadius: 8,
            shadowOffset: { height: 2, width: 0 },
          }}
        >
          <View className="flex-row items-center gap-3">
            <View className="w-10 h-10 rounded-2xl bg-primary/10 items-center justify-center">
              <MaterialIcons name="account-tree" size={20} color="#00612c" />
            </View>
            <View>
              <Text className="font-bold text-on-surface font-headline text-sm">
                Manage Branches
              </Text>
              <Text className="text-xs text-outline font-body mt-0.5">
                Add, edit or remove branches
              </Text>
            </View>
          </View>
          <MaterialIcons name="arrow-forward-ios" size={16} color="#6f7a6e" />
        </TouchableOpacity>

        {/* 1. Allocate Batch Section */}
        <View className="mb-6 space-y-4">
          <View
            className="bg-surface-container-lowest rounded-[2rem] p-6 border border-outline-variant/10"
            style={{
              elevation: 2,
              shadowColor: "#000",
              shadowOpacity: 0.05,
              shadowRadius: 8,
              shadowOffset: { height: 2, width: 0 },
            }}
          >
            <View className="mb-6">
              <Text className="text-outline text-sm font-medium mb-2 font-body">
                Select Batch
              </Text>
              <TouchableOpacity className="bg-surface-container-low rounded-2xl px-4 py-3 flex-row justify-between items-center">
                <Text className="text-on-surface font-headline font-bold text-lg">
                  Batch #2024-OX01
                </Text>
                <MaterialIcons
                  name="expand-more"
                  size={24}
                  className="text-outline"
                />
              </TouchableOpacity>
            </View>

            <View className="bg-primary/5 rounded-3xl p-5 flex-row items-center gap-4">
              <View className="bg-primary p-3 rounded-2xl">
                <MaterialIcons name="inventory-2" size={24} color="white" />
              </View>
              <View>
                <Text className="text-outline text-xs font-semibold uppercase tracking-wider font-label mb-1">
                  Available to allocate
                </Text>
                <Text className="text-2xl font-black text-primary font-headline">
                  {totalAvailable}{" "}
                  <Text className="text-sm font-medium text-outline font-body">
                    Units
                  </Text>
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* 2. Branch Distribution Section */}
        <View className="mb-8 pl-1 pr-1 space-y-4">
          <View className="flex-row items-end justify-between mb-4">
            <Text className="text-xl font-bold text-on-surface font-headline">
              Distribution
            </Text>
            <Text className="text-primary font-bold text-sm font-body">
              Remaining: {remaining}
            </Text>
          </View>

          <View className="space-y-4">
            {/* Branch Card 1 */}
            <View
              className="bg-surface-container-lowest rounded-[2rem] p-5 shadow-sm mb-4"
              style={{
                elevation: 2,
                shadowColor: "#000",
                shadowOpacity: 0.05,
                shadowRadius: 8,
                shadowOffset: { height: 2, width: 0 },
              }}
            >
              <View className="flex-row justify-between items-center">
                <View className="flex-row items-center gap-3">
                  <View className="w-10 h-10 rounded-full bg-secondary-container/50 items-center justify-center">
                    <MaterialIcons
                      name="location-on"
                      size={18}
                      className="text-primary"
                    />
                  </View>
                  <Text className="font-bold text-on-surface font-body">
                    Gulshan-e-Iqbal
                  </Text>
                </View>
                <TextInput
                  className="w-20 bg-surface-container-low rounded-xl text-center font-bold text-primary py-2 font-body"
                  keyboardType="numeric"
                  value={gulshan}
                  onChangeText={setGulshan}
                />
              </View>
              {renderSlider(gulshan)}
            </View>

            {/* Branch Card 2 */}
            <View
              className="bg-surface-container-lowest rounded-[2rem] p-5 shadow-sm mb-4"
              style={{
                elevation: 2,
                shadowColor: "#000",
                shadowOpacity: 0.05,
                shadowRadius: 8,
                shadowOffset: { height: 2, width: 0 },
              }}
            >
              <View className="flex-row justify-between items-center">
                <View className="flex-row items-center gap-3 flex-1">
                  <View className="w-10 h-10 rounded-full bg-secondary-container/50 items-center justify-center">
                    <MaterialIcons
                      name="factory"
                      size={18}
                      className="text-primary"
                    />
                  </View>
                  <Text
                    className="font-bold text-on-surface text-sm font-body"
                    numberOfLines={1}
                  >
                    Korangi Industrial
                  </Text>
                </View>
                <TextInput
                  className="w-20 bg-surface-container-low rounded-xl text-center font-bold text-primary py-2 font-body ml-2"
                  keyboardType="numeric"
                  value={korangi}
                  onChangeText={setKorangi}
                />
              </View>
              {renderSlider(korangi)}
            </View>

            {/* Branch Card 3 */}
            <View
              className="bg-surface-container-lowest rounded-[2rem] p-5 shadow-sm mb-4"
              style={{
                elevation: 2,
                shadowColor: "#000",
                shadowOpacity: 0.05,
                shadowRadius: 8,
                shadowOffset: { height: 2, width: 0 },
              }}
            >
              <View className="flex-row justify-between items-center">
                <View className="flex-row items-center gap-3 flex-1">
                  <View className="w-10 h-10 rounded-full bg-secondary-container/50 items-center justify-center">
                    <MaterialIcons
                      name="storefront"
                      size={18}
                      className="text-primary"
                    />
                  </View>
                  <Text className="font-bold text-on-surface text-sm font-body">
                    North Nazimabad
                  </Text>
                </View>
                <TextInput
                  className="w-20 bg-surface-container-low rounded-xl text-center font-bold text-primary py-2 font-body ml-2"
                  keyboardType="numeric"
                  value={nazimabad}
                  onChangeText={setNazimabad}
                />
              </View>
              {renderSlider(nazimabad)}
            </View>
          </View>
        </View>

        {/* 3. Allocation History/Audit Trail */}
        <View className="mb-6 space-y-4">
          <View className="flex-row items-center justify-between px-1 mb-4">
            <Text className="text-xl font-bold text-on-surface font-headline">
              Recent Activity
            </Text>
            <TouchableOpacity>
              <Text className="text-primary text-sm font-bold font-body">
                View All
              </Text>
            </TouchableOpacity>
          </View>

          <View className="bg-surface-container-low rounded-[2.5rem] p-2 space-y-2">
            {/* Audit Item 1 */}
            <View className="bg-surface-container-lowest rounded-[2rem] p-4 flex-row items-center justify-between mb-2">
              <View className="flex-row items-center gap-4 flex-1">
                <View className="w-12 h-12 rounded-2xl bg-secondary-container/30 items-center justify-center">
                  <Text className="text-[10px] font-bold text-outline">ID</Text>
                  <Text className="text-xs font-black text-on-surface font-headline">
                    OX01
                  </Text>
                </View>
                <View className="flex-1">
                  <Text className="font-bold text-on-surface font-body">
                    Gulshan Branch
                  </Text>
                  <Text className="text-xs text-outline font-medium font-body mt-1">
                    120 Units • 2h ago
                  </Text>
                </View>
              </View>
              <View className="bg-secondary-container px-3 py-1 rounded-full">
                <Text className="text-primary text-[10px] font-bold uppercase tracking-wider">
                  Complete
                </Text>
              </View>
            </View>

            {/* Audit Item 2 */}
            <View className="bg-surface-container-lowest rounded-[2rem] p-4 flex-row items-center justify-between mb-2">
              <View className="flex-row items-center gap-4 flex-1">
                <View className="w-12 h-12 rounded-2xl bg-secondary-container/30 items-center justify-center">
                  <Text className="text-[10px] font-bold text-outline">ID</Text>
                  <Text className="text-xs font-black text-on-surface font-headline">
                    LM04
                  </Text>
                </View>
                <View className="flex-1">
                  <Text className="font-bold text-on-surface font-body">
                    Korangi Center
                  </Text>
                  <Text className="text-xs text-outline font-medium font-body mt-1">
                    85 Units • 5h ago
                  </Text>
                </View>
              </View>
              <View className="bg-tertiary-fixed px-3 py-1 rounded-full">
                <Text className="text-tertiary-container text-[10px] font-bold uppercase tracking-wider">
                  In Progress
                </Text>
              </View>
            </View>

            {/* Audit Item 3 */}
            <View className="bg-surface-container-lowest rounded-[2rem] p-4 flex-row items-center justify-between">
              <View className="flex-row items-center gap-4 flex-1">
                <View className="w-12 h-12 rounded-2xl bg-secondary-container/30 items-center justify-center">
                  <Text className="text-[10px] font-bold text-outline">ID</Text>
                  <Text className="text-xs font-black text-on-surface font-headline">
                    OX00
                  </Text>
                </View>
                <View className="flex-1">
                  <Text className="font-bold text-on-surface font-body">
                    North Nazimabad
                  </Text>
                  <Text className="text-xs text-outline font-medium font-body mt-1">
                    200 Units • 1d ago
                  </Text>
                </View>
              </View>
              <View className="bg-error-container px-3 py-1 rounded-full">
                <Text className="text-on-error-container text-[10px] font-bold uppercase tracking-wider">
                  Pending
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Confirm Allocation Button */}
      <View
        className="absolute z-40"
        style={{ bottom: 90, left: 20, right: 20 }}
      >
        <LinearGradient
          colors={["transparent", "rgba(240,251,243,0.97)", "#f0fbf3"]}
          className="absolute inset-0"
        />
        <TouchableOpacity
          className="active:scale-95"
          style={{ borderRadius: 50, overflow: "hidden" }}
        >
          <LinearGradient
            colors={["#00612c", "#007d3a"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            className="w-full rounded-full py-4 flex-row items-center justify-center gap-3"
            style={{
              borderRadius: 50,
              elevation: 6,
              shadowColor: "#00612c",
              shadowOpacity: 0.3,
              shadowRadius: 12,
              shadowOffset: { height: 4, width: 0 },
            }}
          >
            <Text className="text-on-primary font-bold text-lg font-headline">
              Confirm Allocation
            </Text>
            <MaterialIcons name="check-circle" size={24} color="white" />
          </LinearGradient>
        </TouchableOpacity>
      </View>

      <BottomNavBar />
    </View>
  );
}
