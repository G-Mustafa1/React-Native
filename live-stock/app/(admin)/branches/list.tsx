import { MaterialIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Alert, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { TopAppBar } from "../../../components/TopAppBar";
import {
    FAB_BOTTOM_OFFSET,
    SCROLL_BOTTOM_PADDING,
    SCROLL_TOP_OFFSET,
} from "../../../constants";

type Branch = {
  id: string;
  name: string;
  location: string;
  manager: string;
  phone: string;
  status: "active" | "inactive";
  totalAnimals: number;
  icon: keyof typeof MaterialIcons.glyphMap;
};

const INITIAL_BRANCHES: Branch[] = [
  {
    id: "1",
    name: "Gulshan-e-Iqbal",
    location: "Block 13-D, Gulshan-e-Iqbal, Karachi",
    manager: "Ahmed Raza",
    phone: "+92 300 1234567",
    status: "active",
    totalAnimals: 120,
    icon: "location-on",
  },
  {
    id: "2",
    name: "Korangi Industrial",
    location: "Sector 35, Korangi, Karachi",
    manager: "Bilal Qureshi",
    phone: "+92 321 7654321",
    status: "active",
    totalAnimals: 85,
    icon: "factory",
  },
  {
    id: "3",
    name: "North Nazimabad",
    location: "Block H, North Nazimabad, Karachi",
    manager: "Sara Khan",
    phone: "+92 333 9876543",
    status: "inactive",
    totalAnimals: 0,
    icon: "storefront",
  },
];

export default function BranchListScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [branches, setBranches] = useState<Branch[]>(INITIAL_BRANCHES);

  const handleDelete = (branch: Branch) => {
    Alert.alert(
      "Delete Branch",
      `Are you sure you want to delete "${branch.name}"? This action cannot be undone.`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            setBranches((prev) => prev.filter((b) => b.id !== branch.id));
          },
        },
      ],
    );
  };

  const handleEdit = (branch: Branch) => {
    router.push({
      pathname: "/(admin)/branches/edit",
      params: { id: branch.id, data: JSON.stringify(branch) },
    });
  };

  const totalActive = branches.filter((b) => b.status === "active").length;
  const totalAnimals = branches.reduce((sum, b) => sum + b.totalAnimals, 0);

  return (
    <View className="flex-1 bg-[#f0fbf3]">
      <TopAppBar label="Branches" showBack />

      <ScrollView
        contentContainerStyle={{
          paddingTop: insets.top + SCROLL_TOP_OFFSET,
          paddingBottom: SCROLL_BOTTOM_PADDING,
          paddingHorizontal: 20,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View className="mb-6">
          <Text className="text-secondary font-semibold text-xs uppercase tracking-widest mb-1 font-body">
            Branch Management
          </Text>
          <Text className="text-3xl font-extrabold text-on-surface tracking-tight leading-tight font-headline">
            All Branches
          </Text>
        </View>

        {/* Summary Stats Row */}
        <View className="flex-row gap-3 mb-6">
          <View
            className="flex-1 bg-white rounded-3xl p-4 items-center"
            style={{
              elevation: 2,
              shadowColor: "#000",
              shadowOpacity: 0.06,
              shadowRadius: 8,
              shadowOffset: { height: 2, width: 0 },
            }}
          >
            <View className="w-10 h-10 rounded-2xl bg-primary/10 items-center justify-center mb-2">
              <MaterialIcons name="account-tree" size={20} color="#00612c" />
            </View>
            <Text className="text-2xl font-black text-primary font-headline">
              {branches.length}
            </Text>
            <Text className="text-xs text-outline font-medium font-body mt-0.5">
              Total
            </Text>
          </View>
          <View
            className="flex-1 bg-white rounded-3xl p-4 items-center"
            style={{
              elevation: 2,
              shadowColor: "#000",
              shadowOpacity: 0.06,
              shadowRadius: 8,
              shadowOffset: { height: 2, width: 0 },
            }}
          >
            <View className="w-10 h-10 rounded-2xl bg-green-100 items-center justify-center mb-2">
              <MaterialIcons name="check-circle" size={20} color="#16a34a" />
            </View>
            <Text className="text-2xl font-black text-green-600 font-headline">
              {totalActive}
            </Text>
            <Text className="text-xs text-outline font-medium font-body mt-0.5">
              Active
            </Text>
          </View>
          <View
            className="flex-1 bg-white rounded-3xl p-4 items-center"
            style={{
              elevation: 2,
              shadowColor: "#000",
              shadowOpacity: 0.06,
              shadowRadius: 8,
              shadowOffset: { height: 2, width: 0 },
            }}
          >
            <View className="w-10 h-10 rounded-2xl bg-amber-100 items-center justify-center mb-2">
              <MaterialIcons name="pets" size={20} color="#d97706" />
            </View>
            <Text className="text-2xl font-black text-amber-600 font-headline">
              {totalAnimals}
            </Text>
            <Text className="text-xs text-outline font-medium font-body mt-0.5">
              Animals
            </Text>
          </View>
        </View>

        {/* Branch Cards */}
        <View className="space-y-4">
          {branches.map((branch) => (
            <View
              key={branch.id}
              className="bg-white rounded-[2rem] overflow-hidden mb-4"
              style={{
                elevation: 3,
                shadowColor: "#000",
                shadowOpacity: 0.07,
                shadowRadius: 12,
                shadowOffset: { height: 3, width: 0 },
              }}
            >
              {/* Card Top */}
              <View className="p-5">
                <View className="flex-row items-start justify-between mb-3">
                  <View className="flex-row items-center gap-3 flex-1">
                    <LinearGradient
                      colors={
                        branch.status === "active"
                          ? ["#00612c", "#007d3a"]
                          : ["#9ca3af", "#6b7280"]
                      }
                      className="w-12 h-12 rounded-2xl items-center justify-center"
                    >
                      <MaterialIcons
                        name={branch.icon}
                        size={22}
                        color="white"
                      />
                    </LinearGradient>
                    <View className="flex-1">
                      <Text
                        className="text-base font-bold text-on-surface font-headline"
                        numberOfLines={1}
                      >
                        {branch.name}
                      </Text>
                      <Text
                        className="text-xs text-outline font-medium font-body mt-0.5"
                        numberOfLines={1}
                      >
                        {branch.location}
                      </Text>
                    </View>
                  </View>
                  {/* Status Badge */}
                  <View
                    className={`px-3 py-1 rounded-full ${
                      branch.status === "active"
                        ? "bg-green-100"
                        : "bg-gray-100"
                    }`}
                  >
                    <Text
                      className={`text-[10px] font-bold uppercase tracking-wider ${
                        branch.status === "active"
                          ? "text-green-600"
                          : "text-gray-500"
                      }`}
                    >
                      {branch.status}
                    </Text>
                  </View>
                </View>

                {/* Info Row */}
                <View className="flex-row gap-4 mb-4 bg-[#f0fbf3] rounded-2xl p-3">
                  <View className="flex-row items-center gap-1.5 flex-1">
                    <MaterialIcons name="person" size={14} color="#6f7a6e" />
                    <Text
                      className="text-xs text-outline font-medium font-body"
                      numberOfLines={1}
                    >
                      {branch.manager}
                    </Text>
                  </View>
                  <View className="flex-row items-center gap-1.5">
                    <MaterialIcons name="pets" size={14} color="#6f7a6e" />
                    <Text className="text-xs text-outline font-medium font-body">
                      {branch.totalAnimals} animals
                    </Text>
                  </View>
                </View>

                {/* Action Buttons */}
                <View className="flex-row gap-2">
                  <TouchableOpacity
                    onPress={() => handleEdit(branch)}
                    className="flex-1 flex-row items-center justify-center gap-2 py-2.5 rounded-2xl border border-primary/20 bg-primary/5 active:scale-95"
                  >
                    <MaterialIcons name="edit" size={16} color="#00612c" />
                    <Text className="text-primary text-sm font-bold font-body">
                      Edit
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => handleDelete(branch)}
                    className="flex-1 flex-row items-center justify-center gap-2 py-2.5 rounded-2xl border border-red-200 bg-red-50 active:scale-95"
                  >
                    <MaterialIcons
                      name="delete-outline"
                      size={16}
                      color="#ef4444"
                    />
                    <Text className="text-red-500 text-sm font-bold font-body">
                      Delete
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))}

          {branches.length === 0 && (
            <View className="items-center py-16">
              <View className="w-20 h-20 rounded-full bg-primary/10 items-center justify-center mb-4">
                <MaterialIcons name="account-tree" size={36} color="#00612c" />
              </View>
              <Text className="text-lg font-bold text-on-surface font-headline mb-2">
                No Branches Yet
              </Text>
              <Text className="text-sm text-outline font-body text-center px-8">
                Add your first branch to start managing livestock distribution.
              </Text>
            </View>
          )}
        </View>
      </ScrollView>

      {/* FAB - Add Branch */}
      <View
        className="absolute z-40"
        style={{ bottom: insets.bottom + FAB_BOTTOM_OFFSET, right: 20 }}
      >
        <TouchableOpacity
          onPress={() => router.push("/(admin)/branches/add")}
          className="shadow-2xl active:scale-95"
          style={{
            shadowColor: "#00612c",
            shadowOpacity: 0.4,
            shadowRadius: 16,
            shadowOffset: { height: 6, width: 0 },
            overflow: "hidden",
            borderRadius: 24,
          }}
        >
          <LinearGradient
            colors={["#00612c", "#007d3a"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            className="flex-row items-center gap-2 px-6 py-4 rounded-full"
            style={{ borderRadius: 24 }}
          >
            <MaterialIcons name="add" size={22} color="white" />
            <Text className="text-white font-bold text-base font-headline">
              Add Branch
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}
