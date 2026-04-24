import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BottomNavBar } from "../../components/BottomNavBar";
import { TopAppBar } from "../../components/TopAppBar";
import { SCROLL_BOTTOM_PADDING, SCROLL_TOP_OFFSET } from "../../constants";

export default function AllocateBatchScreen() {
  const router = useRouter();
  const [selectedBranch, setSelectedBranch] = useState<string | null>(null);
  const [units, setUnits] = useState("");
  const insets = useSafeAreaInsets();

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
        {/* Header with Back Button */}
        <View className="flex-row items-center gap-4 mb-8">
          <TouchableOpacity
            onPress={() => router.back()}
            className="w-10 h-10 bg-surface-container rounded-full items-center justify-center active:scale-95"
          >
            <MaterialIcons
              name="arrow-back"
              size={24}
              className="text-on-surface"
            />
          </TouchableOpacity>
          <View>
            <Text className="font-headline text-2xl font-extrabold text-on-surface tracking-tight">
              Allocate Batch
            </Text>
            <Text className="font-body text-on-surface-variant text-sm">
              Distribute livestock to branches
            </Text>
          </View>
        </View>

        {/* Selected Batch Info (Readonly) */}
        <View className="bg-primary/10 rounded-2xl p-5 mb-6 border border-primary/20">
          <View className="flex-row items-start justify-between mb-2">
            <View>
              <Text className="text-primary text-[10px] font-bold uppercase tracking-widest mb-1">
                Target Batch
              </Text>
              <Text className="font-headline font-bold text-xl text-primary">
                #LV-8921
              </Text>
            </View>
            <MaterialIcons
              name="inventory"
              size={28}
              className="text-primary/50"
            />
          </View>
          <Text className="text-primary/80 text-sm font-medium">
            Available Units: 142
          </Text>
        </View>

        {/* Form Fields */}
        <View className="space-y-6">
          {/* Branch Selection */}
          <View>
            <Text className="font-body text-sm font-bold text-on-surface mb-2 ml-1">
              Select Branch
            </Text>
            <View className="flex-row flex-wrap gap-3">
              {["North Highlands", "Central Valley", "East Coast"].map(
                (branch) => (
                  <TouchableOpacity
                    key={branch}
                    onPress={() => setSelectedBranch(branch)}
                    className={`px-4 py-3 rounded-xl border ${selectedBranch === branch ? "bg-primary border-primary" : "bg-surface-container-lowest border-outline-variant/30"}`}
                  >
                    <Text
                      className={`font-medium ${selectedBranch === branch ? "text-white" : "text-on-surface"}`}
                    >
                      {branch}
                    </Text>
                  </TouchableOpacity>
                ),
              )}
            </View>
          </View>

          {/* Units Input */}
          <View className="mt-4">
            <Text className="font-body text-sm font-bold text-on-surface mb-2 ml-1">
              Units to Allocate
            </Text>
            <View className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-4 py-1 flex-row items-center focus:border-primary">
              <MaterialIcons
                name="pets"
                size={20}
                className="text-outline mr-2"
              />
              <TextInput
                className="flex-1 h-12 font-body text-base text-on-surface"
                placeholder="e.g. 50"
                keyboardType="numeric"
                value={units}
                onChangeText={setUnits}
                placeholderTextColor="#9ca3af"
              />
            </View>
            <Text className="text-on-surface-variant text-xs mt-2 ml-1">
              Must be less than or equal to 142
            </Text>
          </View>

          {/* Allocation Notes */}
          <View className="mt-4">
            <Text className="font-body text-sm font-bold text-on-surface mb-2 ml-1">
              Driver / Notes (Optional)
            </Text>
            <View className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-4 py-3">
              <TextInput
                className="font-body text-base text-on-surface"
                placeholder="Add special instructions or assign driver..."
                multiline
                numberOfLines={3}
                style={{ height: 80, textAlignVertical: "top" }}
                placeholderTextColor="#9ca3af"
              />
            </View>
          </View>
        </View>

        {/* Action Button */}
        <View className="mt-10">
          <TouchableOpacity
            onPress={() => router.replace("/allocations")}
            className={`w-full py-4 rounded-xl items-center shadow-sm flex-row justify-center gap-2 overflow-hidden ${selectedBranch && units ? "bg-[#007d3a]" : "bg-surface-container-highest"}`}
            style={{ borderRadius: 12 }}
            disabled={!selectedBranch || !units}
          >
            <MaterialIcons
              name="check-circle"
              size={20}
              color={selectedBranch && units ? "white" : "#a1a1aa"}
            />
            <Text
              className={`font-bold text-base uppercase tracking-wider ${selectedBranch && units ? "text-white" : "text-outline"}`}
            >
              Confirm Allocation
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <BottomNavBar />
    </View>
  );
}
