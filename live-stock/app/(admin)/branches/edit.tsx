import { MaterialIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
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
import { TopAppBar } from "../../../components/TopAppBar";
import { SCROLL_TOP_OFFSET } from "../../../constants";

const BRANCH_ICONS = [
  { key: "location-on", label: "Location" },
  { key: "storefront", label: "Store" },
  { key: "factory", label: "Factory" },
  { key: "home", label: "Home" },
  { key: "warehouse", label: "Warehouse" },
  { key: "local-shipping", label: "Shipping" },
] as const;

type IconKey = (typeof BRANCH_ICONS)[number]["key"];

export default function EditBranchScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const params = useLocalSearchParams<{ id: string; data: string }>();

  // Parse existing data passed via params
  const existingData = params.data ? JSON.parse(params.data) : {};

  const [name, setName] = useState(existingData.name || "");
  const [location, setLocation] = useState(existingData.location || "");
  const [manager, setManager] = useState(existingData.manager || "");
  const [phone, setPhone] = useState(existingData.phone || "");
  const [email, setEmail] = useState(existingData.email || "");
  const [notes, setNotes] = useState(existingData.notes || "");
  const [selectedIcon, setSelectedIcon] = useState<IconKey>(
    (existingData.icon as IconKey) || "location-on",
  );
  const [status, setStatus] = useState<"active" | "inactive">(
    existingData.status || "active",
  );
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = "Branch name is required";
    if (!location.trim()) newErrors.location = "Location is required";
    if (!manager.trim()) newErrors.manager = "Manager name is required";
    if (!phone.trim()) newErrors.phone = "Phone number is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    // TODO: connect to real API / Redux store
    Alert.alert("Updated", `"${name}" branch has been updated successfully!`, [
      { text: "OK", onPress: () => router.back() },
    ]);
  };

  const InputField = ({
    label,
    value,
    onChangeText,
    placeholder,
    keyboardType = "default",
    icon,
    errorKey,
    multiline = false,
  }: {
    label: string;
    value: string;
    onChangeText: (v: string) => void;
    placeholder: string;
    keyboardType?: "default" | "phone-pad" | "email-address";
    icon: keyof typeof MaterialIcons.glyphMap;
    errorKey: string;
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
        style={{
          elevation: 1,
          shadowColor: "#000",
          shadowOpacity: 0.04,
          shadowRadius: 6,
          shadowOffset: { height: 1, width: 0 },
        }}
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
            multiline ? "py-3 leading-5" : "py-3.5"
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
      <TopAppBar label="Edit Branch" showBack />

      <ScrollView
        contentContainerStyle={{
          paddingTop: insets.top + SCROLL_TOP_OFFSET,
          paddingBottom: 140,
          paddingHorizontal: 20,
        }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View className="mb-6">
          <Text className="text-secondary font-semibold text-xs uppercase tracking-widest mb-1 font-body">
            Edit Branch
          </Text>
          <Text className="text-3xl font-extrabold text-on-surface tracking-tight leading-tight font-headline">
            {name || "Branch Details"}
          </Text>
          <Text className="text-sm text-outline font-body mt-1">
            Update the details for this branch.
          </Text>
        </View>

        {/* Branch ID Badge */}
        {params.id && (
          <View className="flex-row items-center gap-2 mb-5 bg-white/70 border border-primary/10 rounded-2xl p-3">
            <MaterialIcons name="fingerprint" size={16} color="#00612c" />
            <Text className="text-xs text-outline font-medium font-body">
              Branch ID:{" "}
            </Text>
            <Text className="text-xs font-bold text-primary font-body">
              {params.id}
            </Text>
          </View>
        )}

        {/* Icon Picker */}
        <View className="mb-6">
          <Text className="text-xs font-semibold text-outline uppercase tracking-widest mb-3 font-body">
            Branch Icon
          </Text>
          <View className="flex-row gap-3 flex-wrap">
            {BRANCH_ICONS.map((ic) => (
              <TouchableOpacity
                key={ic.key}
                onPress={() => setSelectedIcon(ic.key)}
                className="items-center gap-1.5"
              >
                <LinearGradient
                  colors={
                    selectedIcon === ic.key
                      ? ["#00612c", "#007d3a"]
                      : ["#ffffff", "#f9fafb"]
                  }
                  className={`w-14 h-14 rounded-2xl items-center justify-center border ${
                    selectedIcon === ic.key
                      ? "border-primary"
                      : "border-[#00612c]/10"
                  }`}
                  style={{
                    elevation: selectedIcon === ic.key ? 4 : 1,
                    shadowColor: "#00612c",
                    shadowOpacity: selectedIcon === ic.key ? 0.25 : 0.04,
                    shadowRadius: 8,
                    shadowOffset: { height: 2, width: 0 },
                  }}
                >
                  <MaterialIcons
                    name={ic.key as any}
                    size={22}
                    color={selectedIcon === ic.key ? "white" : "#6f7a6e"}
                  />
                </LinearGradient>
                <Text
                  className={`text-[10px] font-semibold font-body ${
                    selectedIcon === ic.key ? "text-primary" : "text-outline"
                  }`}
                >
                  {ic.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Status Toggle */}
        <View className="mb-6">
          <Text className="text-xs font-semibold text-outline uppercase tracking-widest mb-3 font-body">
            Status
          </Text>
          <View className="flex-row gap-3">
            {(["active", "inactive"] as const).map((s) => (
              <TouchableOpacity
                key={s}
                onPress={() => setStatus(s)}
                className={`flex-1 flex-row items-center justify-center gap-2 py-3 rounded-2xl border ${
                  status === s
                    ? s === "active"
                      ? "bg-green-50 border-green-300"
                      : "bg-gray-100 border-gray-300"
                    : "bg-white border-[#00612c]/10"
                }`}
              >
                <MaterialIcons
                  name={s === "active" ? "check-circle" : "cancel"}
                  size={18}
                  color={
                    status === s
                      ? s === "active"
                        ? "#16a34a"
                        : "#6b7280"
                      : "#9ca3af"
                  }
                />
                <Text
                  className={`font-bold text-sm font-body capitalize ${
                    status === s
                      ? s === "active"
                        ? "text-green-600"
                        : "text-gray-600"
                      : "text-gray-400"
                  }`}
                >
                  {s}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Form Section */}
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
            Basic Information
          </Text>

          <InputField
            label="Branch Name *"
            value={name}
            onChangeText={setName}
            placeholder="e.g. Gulshan-e-Iqbal"
            icon="account-tree"
            errorKey="name"
          />
          <InputField
            label="Address / Location *"
            value={location}
            onChangeText={setLocation}
            placeholder="e.g. Block 13-D, Karachi"
            icon="place"
            errorKey="location"
          />
        </View>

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
            Manager Details
          </Text>

          <InputField
            label="Manager Name *"
            value={manager}
            onChangeText={setManager}
            placeholder="e.g. Ahmed Raza"
            icon="person"
            errorKey="manager"
          />
          <InputField
            label="Phone Number *"
            value={phone}
            onChangeText={setPhone}
            placeholder="+92 300 0000000"
            icon="phone"
            errorKey="phone"
            keyboardType="phone-pad"
          />
          <InputField
            label="Email Address"
            value={email}
            onChangeText={setEmail}
            placeholder="manager@example.com"
            icon="email"
            errorKey="email"
            keyboardType="email-address"
          />
        </View>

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
            Additional Notes
          </Text>

          <InputField
            label="Notes (Optional)"
            value={notes}
            onChangeText={setNotes}
            placeholder="Any extra details about this branch..."
            icon="notes"
            errorKey="notes"
            multiline
          />
        </View>

        {/* Danger Zone */}
        <View
          className="bg-red-50 border border-red-100 rounded-[2rem] p-5 mb-4"
          style={{ elevation: 1 }}
        >
          <Text className="text-base font-bold text-red-600 font-headline mb-1">
            Danger Zone
          </Text>
          <Text className="text-xs text-red-400 font-body mb-4">
            Deleting this branch is irreversible and will remove all associated
            data.
          </Text>
          <TouchableOpacity
            onPress={() =>
              Alert.alert(
                "Delete Branch",
                `Are you sure you want to delete "${name}"?`,
                [
                  { text: "Cancel", style: "cancel" },
                  {
                    text: "Delete",
                    style: "destructive",
                    onPress: () => router.back(),
                  },
                ],
              )
            }
            className="flex-row items-center justify-center gap-2 py-3 rounded-2xl border border-red-200 bg-white active:scale-95"
          >
            <MaterialIcons name="delete-forever" size={18} color="#ef4444" />
            <Text className="text-red-500 font-bold text-sm font-body">
              Delete This Branch
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Bottom Save Button */}
      <View
        className="absolute bottom-0 left-0 right-0 px-5 z-40"
        style={{ paddingBottom: Math.max(insets.bottom, 20) + 8 }}
      >
        <LinearGradient
          colors={["transparent", "rgba(240,251,243,0.98)", "#f0fbf3"]}
          className="absolute inset-0"
        />
        <TouchableOpacity
          onPress={handleSave}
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
            <MaterialIcons name="save" size={22} color="white" />
            <Text className="text-white font-bold text-lg font-headline">
              Save Changes
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}
