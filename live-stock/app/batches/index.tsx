import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  Platform,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { BlurView } from "expo-blur";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BottomNavBar } from "../../components/BottomNavBar";
import { TopAppBar } from "../../components/TopAppBar";
import {
  SCROLL_TOP_OFFSET,
  SCROLL_BOTTOM_PADDING,
  FAB_BOTTOM_OFFSET,
} from "../../constants";

type BatchStatus = "active" | "in_progress" | "complete" | "pending";

type Batch = {
  id: string;
  batchNo: string;
  category: string;
  totalAnimals: number;
  allocated: number;
  arrivalDate: string;
  status: BatchStatus;
  supplier: string;
  notes: string;
};

const STATUS_CONFIG: Record<
  BatchStatus,
  { label: string; bg: string; text: string }
> = {
  active: { label: "Active", bg: "bg-primary/10", text: "text-primary" },
  in_progress: {
    label: "In Progress",
    bg: "bg-amber-100",
    text: "text-amber-600",
  },
  complete: { label: "Complete", bg: "bg-green-100", text: "text-green-600" },
  pending: { label: "Pending", bg: "bg-red-100", text: "text-red-500" },
};

const INITIAL_BATCHES: Batch[] = [
  {
    id: "1",
    batchNo: "#B-2024-001",
    category: "Bulls",
    totalAnimals: 142,
    allocated: 142,
    arrivalDate: "Oct 12, 2024",
    status: "complete",
    supplier: "Al-Raza Farms",
    notes: "All animals vaccinated on arrival.",
  },
  {
    id: "2",
    batchNo: "#B-2024-002",
    category: "Heifers",
    totalAnimals: 85,
    allocated: 45,
    arrivalDate: "Nov 02, 2024",
    status: "in_progress",
    supplier: "Punjab Livestock Co.",
    notes: "Partial allocation to Gulshan branch.",
  },
  {
    id: "3",
    batchNo: "#B-2024-003",
    category: "Mixed",
    totalAnimals: 210,
    allocated: 0,
    arrivalDate: "Dec 15, 2024",
    status: "pending",
    supplier: "Sindh Cattle Market",
    notes: "Awaiting branch assignment.",
  },
];

export default function BatchesScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [batches, setBatches] = useState<Batch[]>(INITIAL_BATCHES);
  const [filterStatus, setFilterStatus] = useState<BatchStatus | "all">("all");

  const filtered =
    filterStatus === "all"
      ? batches
      : batches.filter((b) => b.status === filterStatus);

  const totalAnimals = batches.reduce((s, b) => s + b.totalAnimals, 0);
  const totalAllocated = batches.reduce((s, b) => s + b.allocated, 0);
  const completedCount = batches.filter((b) => b.status === "complete").length;

  const handleDelete = (batch: Batch) => {
    Alert.alert(
      "Delete Batch",
      `Delete batch "${batch.batchNo}"? This cannot be undone.`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () =>
            setBatches((prev) => prev.filter((b) => b.id !== batch.id)),
        },
      ],
    );
  };

  const handleEdit = (batch: Batch) => {
    router.push({
      pathname: "/batches/edit",
      params: { id: batch.id, data: JSON.stringify(batch) },
    });
  };

  const allocPct = (b: Batch) =>
    b.totalAnimals > 0 ? Math.round((b.allocated / b.totalAnimals) * 100) : 0;

  const FILTERS: { key: BatchStatus | "all"; label: string }[] = [
    { key: "all", label: "All" },
    { key: "active", label: "Active" },
    { key: "in_progress", label: "In Progress" },
    { key: "complete", label: "Complete" },
    { key: "pending", label: "Pending" },
  ];

  return (
    <View className="flex-1 bg-[#f0fbf3]">
      <TopAppBar />

      <ScrollView
        contentContainerStyle={{
          paddingTop: insets.top + SCROLL_TOP_OFFSET,
          paddingBottom: SCROLL_BOTTOM_PADDING + 20,
          paddingHorizontal: 20,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View className="mb-6">
          <Text className="text-secondary font-semibold text-xs uppercase tracking-widest mb-1 font-body">
            Livestock Management
          </Text>
          <Text className="text-3xl font-extrabold text-on-surface tracking-tight leading-tight font-headline">
            Batch List
          </Text>
        </View>

        {/* Stats Row */}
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
              <MaterialIcons name="inventory-2" size={20} color="#00612c" />
            </View>
            <Text className="text-2xl font-black text-primary font-headline">
              {batches.length}
            </Text>
            <Text className="text-xs text-outline font-medium font-body mt-0.5">
              Batches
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
              {completedCount}
            </Text>
            <Text className="text-xs text-outline font-medium font-body mt-0.5">
              Done
            </Text>
          </View>
        </View>

        {/* Filter Chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="mb-5 -mx-1"
          contentContainerStyle={{ paddingHorizontal: 4, gap: 8 }}
        >
          {FILTERS.map((f) => (
            <TouchableOpacity
              key={f.key}
              onPress={() => setFilterStatus(f.key)}
              className={`px-4 py-2 rounded-full border ${
                filterStatus === f.key
                  ? "bg-primary border-primary"
                  : "bg-white border-[#00612c]/15"
              }`}
            >
              <Text
                className={`text-xs font-bold font-body ${
                  filterStatus === f.key ? "text-white" : "text-outline"
                }`}
              >
                {f.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Batch Cards */}
        <View>
          {filtered.map((batch) => {
            const pct = allocPct(batch);
            const cfg = STATUS_CONFIG[batch.status];
            return (
              <View
                key={batch.id}
                className="bg-white rounded-[2rem] overflow-hidden mb-4"
                style={{
                  elevation: 3,
                  shadowColor: "#000",
                  shadowOpacity: 0.07,
                  shadowRadius: 12,
                  shadowOffset: { height: 3, width: 0 },
                }}
              >
                <View className="p-5">
                  {/* Top Row */}
                  <View className="flex-row items-start justify-between mb-4">
                    <View className="flex-row items-center gap-3 flex-1">
                      <LinearGradient
                        colors={["#00612c", "#007d3a"]}
                        className="w-12 h-12 rounded-2xl items-center justify-center"
                      >
                        <MaterialIcons
                          name="inventory-2"
                          size={22}
                          color="white"
                        />
                      </LinearGradient>
                      <View className="flex-1">
                        <Text className="font-bold text-base text-on-surface font-headline">
                          {batch.batchNo}
                        </Text>
                        <Text className="text-xs text-outline font-body mt-0.5">
                          {batch.supplier}
                        </Text>
                      </View>
                    </View>
                    <View className={`px-3 py-1 rounded-full ${cfg.bg}`}>
                      <Text
                        className={`text-[10px] font-bold uppercase tracking-wider ${cfg.text}`}
                      >
                        {cfg.label}
                      </Text>
                    </View>
                  </View>

                  {/* Info Grid */}
                  <View className="flex-row flex-wrap gap-y-3 mb-4 bg-[#f0fbf3] rounded-2xl p-3">
                    <View className="w-1/2 flex-row items-center gap-2">
                      <MaterialIcons name="pets" size={14} color="#6f7a6e" />
                      <View>
                        <Text className="text-[10px] text-outline font-body">
                          Animals
                        </Text>
                        <Text className="text-sm font-bold text-on-surface font-body">
                          {batch.totalAnimals} Units
                        </Text>
                      </View>
                    </View>
                    <View className="w-1/2 flex-row items-center gap-2">
                      <MaterialIcons
                        name="category"
                        size={14}
                        color="#6f7a6e"
                      />
                      <View>
                        <Text className="text-[10px] text-outline font-body">
                          Category
                        </Text>
                        <Text className="text-sm font-bold text-on-surface font-body">
                          {batch.category}
                        </Text>
                      </View>
                    </View>
                    <View className="w-1/2 flex-row items-center gap-2">
                      <MaterialIcons
                        name="calendar-today"
                        size={14}
                        color="#6f7a6e"
                      />
                      <View>
                        <Text className="text-[10px] text-outline font-body">
                          Arrived
                        </Text>
                        <Text className="text-sm font-bold text-on-surface font-body">
                          {batch.arrivalDate}
                        </Text>
                      </View>
                    </View>
                    <View className="w-1/2 flex-row items-center gap-2">
                      <MaterialIcons
                        name="pie-chart"
                        size={14}
                        color="#6f7a6e"
                      />
                      <View>
                        <Text className="text-[10px] text-outline font-body">
                          Allocated
                        </Text>
                        <Text className="text-sm font-bold text-on-surface font-body">
                          {batch.allocated}/{batch.totalAnimals}
                        </Text>
                      </View>
                    </View>
                  </View>

                  {/* Progress Bar */}
                  <View className="mb-1">
                    <View className="flex-row justify-between mb-1">
                      <Text className="text-[10px] text-outline font-body">
                        Allocation Progress
                      </Text>
                      <Text className="text-[10px] font-bold text-primary font-body">
                        {pct}%
                      </Text>
                    </View>
                    <View className="h-2 bg-[#f0fbf3] rounded-full overflow-hidden">
                      <View
                        className="h-full bg-primary rounded-full"
                        style={{ width: `${pct}%` }}
                      />
                    </View>
                  </View>

                  {/* Divider */}
                  <View className="h-px bg-black/5 mt-4 mb-3" />

                  {/* Action Buttons */}
                  <View className="flex-row gap-2">
                    <TouchableOpacity
                      onPress={() => handleEdit(batch)}
                      className="flex-1 flex-row items-center justify-center gap-2 py-2.5 rounded-2xl border border-primary/20 bg-primary/5 active:scale-95"
                    >
                      <MaterialIcons name="edit" size={15} color="#00612c" />
                      <Text className="text-primary text-sm font-bold font-body">
                        Edit
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() =>
                        router.push({
                          pathname: "/allocations/add",
                          params: { batchId: batch.id, batchNo: batch.batchNo },
                        })
                      }
                      className="flex-1 flex-row items-center justify-center gap-2 py-2.5 rounded-2xl border border-amber-200 bg-amber-50 active:scale-95"
                    >
                      <MaterialIcons
                        name="call-split"
                        size={15}
                        color="#d97706"
                      />
                      <Text className="text-amber-600 text-sm font-bold font-body">
                        Allocate
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => handleDelete(batch)}
                      className="w-10 h-10 items-center justify-center rounded-2xl border border-red-200 bg-red-50 active:scale-95"
                    >
                      <MaterialIcons
                        name="delete-outline"
                        size={18}
                        color="#ef4444"
                      />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            );
          })}

          {filtered.length === 0 && (
            <View className="items-center py-16">
              <View className="w-20 h-20 rounded-full bg-primary/10 items-center justify-center mb-4">
                <MaterialIcons name="inventory-2" size={36} color="#00612c" />
              </View>
              <Text className="text-lg font-bold text-on-surface font-headline mb-2">
                No Batches Found
              </Text>
              <Text className="text-sm text-outline font-body text-center px-8">
                No batches match the selected filter. Try another filter or add
                a new batch.
              </Text>
            </View>
          )}
        </View>
      </ScrollView>

      {/* FAB – Add Batch */}

      <TouchableOpacity
        onPress={() => router.push("/batches/add")}
        activeOpacity={0.85}
        style={{
          shadowColor: "#00612c",
          shadowOpacity: 0.4,
          shadowRadius: 16,
          shadowOffset: { height: 6, width: 0 },
          elevation: 8,
          position: "absolute",
          bottom: insets.bottom + FAB_BOTTOM_OFFSET,
          right: 20,
          zIndex: 40,
          borderRadius: 30, // ✅ add karo
          overflow: "hidden", // ✅ square box fix
        }}
      >
        <LinearGradient
          colors={["#00612c", "#007d3a"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{
            width: 60,
            height: 60,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <MaterialIcons name="add" size={28} color="white" />
        </LinearGradient>
      </TouchableOpacity>

      <BottomNavBar />
    </View>
  );
}
