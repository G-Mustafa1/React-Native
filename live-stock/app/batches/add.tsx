import { MaterialIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { TopAppBar } from "../../components/TopAppBar";
import { SCROLL_TOP_OFFSET } from "../../constants";

type BatchStatus = "active" | "in_progress" | "complete" | "pending";

const CATEGORIES = ["Bulls", "Heifers", "Calves", "Mixed", "Goats", "Sheep"];

const STATUSES: {
  key: BatchStatus;
  label: string;
  icon: keyof typeof MaterialIcons.glyphMap;
}[] = [
  { key: "active", label: "Active", icon: "play-circle" },
  { key: "in_progress", label: "In Progress", icon: "hourglass-top" },
  { key: "complete", label: "Complete", icon: "check-circle" },
  { key: "pending", label: "Pending", icon: "schedule" },
];

export default function AddBatchScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [batchNo, setBatchNo] = useState("");
  const [category, setCategory] = useState("Bulls");
  const [totalAnimals, setTotalAnimals] = useState("");
  const [arrivalDate, setArrivalDate] = useState("");
  const [supplier, setSupplier] = useState("");
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState<BatchStatus>("pending");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!batchNo.trim()) e.batchNo = "Batch number is required";
    if (!totalAnimals.trim()) e.totalAnimals = "Total animals is required";
    if (!arrivalDate.trim()) e.arrivalDate = "Arrival date is required";
    if (!supplier.trim()) e.supplier = "Supplier name is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleCreate = () => {
    if (!validate()) return;
    Alert.alert(
      "Success",
      `Batch "${batchNo}" has been created successfully!`,
      [{ text: "OK", onPress: () => router.back() }],
    );
  };

  const InputField = ({
    label,
    value,
    onChangeText,
    placeholder,
    errorKey,
    keyboardType = "default",
    icon,
    multiline = false,
  }: {
    label: string;
    value: string;
    onChangeText: (v: string) => void;
    placeholder: string;
    errorKey: string;
    keyboardType?: "default" | "numeric" | "phone-pad";
    icon: keyof typeof MaterialIcons.glyphMap;
    multiline?: boolean;
  }) => (
    <View className="mb-5">
      <Text className="text-xs font-semibold text-outline uppercase tracking-widest mb-2 font-body">
        {label}
      </Text>
      <View
        className={`flex-row items-center bg-[#f0fbf3] rounded-2xl px-4 border ${
          errors[errorKey] ? "border-red-300" : "border-[#00612c]/10"
        }`}
        style={{ elevation: 1 }}
      >
        <MaterialIcons
          name={icon}
          size={18}
          color={errors[errorKey] ? "#ef4444" : "#6f7a6e"}
        />
        <TextInput
          value={value}
          onChangeText={(v) => {
            onChangeText(v);
            if (errors[errorKey]) setErrors((e) => ({ ...e, [errorKey]: "" }));
          }}
          placeholder={placeholder}
          placeholderTextColor="#9ca3af"
          keyboardType={keyboardType}
          multiline={multiline}
          numberOfLines={multiline ? 3 : 1}
          className={`flex-1 ml-3 text-on-surface font-body font-medium text-sm ${
            multiline ? "py-3" : "py-3.5"
          }`}
        />
      </View>
      {errors[errorKey] ? (
        <Text className="text-red-500 text-xs mt-1.5 ml-1 font-body">
          {errors[errorKey]}
        </Text>
      ) : null}
    </View>
  );

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-[#f0fbf3]"
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <TopAppBar label="Add Batch" showBack />

      <ScrollView
        contentContainerStyle={{
          paddingTop: insets.top + SCROLL_TOP_OFFSET,
          paddingBottom: 140,
          paddingHorizontal: 20,
        }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Page Header */}
        <View className="mb-6">
          <Text className="text-secondary font-semibold text-xs uppercase tracking-widest mb-1 font-body">
            New Registration
          </Text>
          <Text className="text-3xl font-extrabold text-on-surface tracking-tight leading-tight font-headline">
            Add New Batch
          </Text>
          <Text className="text-sm text-outline font-body mt-1">
            Record a new livestock arrival into the system.
          </Text>
        </View>

        {/* Status Picker */}
        <View className="mb-6">
          <Text className="text-xs font-semibold text-outline uppercase tracking-widest mb-3 font-body">
            Status
          </Text>
          <View className="flex-row flex-wrap gap-2">
            {STATUSES.map((s) => {
              const isActive = status === s.key;
              return (
                <TouchableOpacity
                  key={s.key}
                  onPress={() => setStatus(s.key)}
                  className={`flex-row items-center gap-2 px-4 py-2.5 rounded-2xl border ${
                    isActive
                      ? "bg-primary border-primary"
                      : "bg-white border-[#00612c]/10"
                  }`}
                >
                  <MaterialIcons
                    name={s.icon}
                    size={15}
                    color={isActive ? "white" : "#6f7a6e"}
                  />
                  <Text
                    className={`text-xs font-bold font-body ${
                      isActive ? "text-white" : "text-outline"
                    }`}
                  >
                    {s.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Category Picker */}
        <View className="mb-6">
          <Text className="text-xs font-semibold text-outline uppercase tracking-widest mb-3 font-body">
            Animal Category
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 8 }}
          >
            {CATEGORIES.map((cat) => (
              <TouchableOpacity
                key={cat}
                onPress={() => setCategory(cat)}
                className={`px-5 py-3 rounded-2xl border ${
                  category === cat
                    ? "bg-primary border-primary"
                    : "bg-white border-[#00612c]/10"
                }`}
              >
                <Text
                  className={`text-sm font-bold font-body ${
                    category === cat ? "text-white" : "text-outline"
                  }`}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Form: Batch Info */}
        <View
          className="bg-white rounded-[2rem] p-5 mb-4"
          style={{
            elevation: 2,
            shadowColor: "#000",
            shadowOpacity: 0.05,
            shadowRadius: 10,
            shadowOffset: { height: 2, width: 0 },
          }}
        >
          <Text className="text-base font-bold text-on-surface font-headline mb-4">
            Batch Information
          </Text>

          <InputField
            label="Batch Number *"
            value={batchNo}
            onChangeText={setBatchNo}
            placeholder="e.g. #B-2025-001"
            icon="tag"
            errorKey="batchNo"
          />
          <InputField
            label="Total Animals *"
            value={totalAnimals}
            onChangeText={setTotalAnimals}
            placeholder="e.g. 150"
            icon="pets"
            errorKey="totalAnimals"
            keyboardType="numeric"
          />
          <InputField
            label="Arrival Date *"
            value={arrivalDate}
            onChangeText={setArrivalDate}
            placeholder="e.g. Jan 15, 2025"
            icon="calendar-today"
            errorKey="arrivalDate"
          />
        </View>

        {/* Form: Supplier & Notes */}
        <View
          className="bg-white rounded-[2rem] p-5 mb-4"
          style={{
            elevation: 2,
            shadowColor: "#000",
            shadowOpacity: 0.05,
            shadowRadius: 10,
            shadowOffset: { height: 2, width: 0 },
          }}
        >
          <Text className="text-base font-bold text-on-surface font-headline mb-4">
            Supplier & Notes
          </Text>

          <InputField
            label="Supplier Name *"
            value={supplier}
            onChangeText={setSupplier}
            placeholder="e.g. Punjab Livestock Co."
            icon="store"
            errorKey="supplier"
          />
          <InputField
            label="Notes (Optional)"
            value={notes}
            onChangeText={setNotes}
            placeholder="Any special handling requirements..."
            icon="notes"
            errorKey="notes"
            multiline
          />
        </View>
      </ScrollView>

      {/* Bottom Create Button */}
      <View
        className="absolute bottom-0 left-0 right-0 px-5 z-40"
        style={{ paddingBottom: Math.max(insets.bottom, 20) + 8 }}
      >
        <LinearGradient
          colors={["transparent", "rgba(240,251,243,0.98)", "#f0fbf3"]}
          className="absolute inset-0"
        />
        <TouchableOpacity
          onPress={handleCreate}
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
              elevation: 8,
              shadowColor: "#00612c",
              shadowOpacity: 0.35,
              shadowRadius: 16,
              shadowOffset: { height: 4, width: 0 },
            }}
          >
            <MaterialIcons name="add-circle" size={22} color="white" />
            <Text className="text-white font-bold text-lg font-headline">
              Create Batch
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}
