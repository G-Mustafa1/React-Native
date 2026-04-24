import { MaterialIcons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    Alert,
    Image,
    ScrollView,
    Switch,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { TopAppBar } from "../../../components/TopAppBar";
import { SCROLL_TOP_OFFSET } from "../../../constants";

const ROLES = ["Admin", "Manager", "Staff"];

const ROLE_STYLES: Record<
  string,
  { bg: string; text: string; border: string }
> = {
  Admin: { bg: "#fff8e1", text: "#7a5c00", border: "#f5c842" },
  Manager: { bg: "#e6f4ec", text: "#00612c", border: "#007d3a" },
  Staff: { bg: "#e8eaf6", text: "#3949ab", border: "#7986cb" },
};

const PERMISSIONS = [
  {
    key: "reports",
    label: "View Reports",
    desc: "Access analytics & exports",
    default: true,
  },
  {
    key: "orders",
    label: "Manage Orders",
    desc: "Create & update orders",
    default: true,
  },
  {
    key: "inventory",
    label: "Manage Inventory",
    desc: "Stock & product control",
    default: false,
  },
  {
    key: "finance",
    label: "Financial Access",
    desc: "View & approve payments",
    default: false,
  },
  {
    key: "users",
    label: "User Management",
    desc: "Add & remove staff members",
    default: false,
  },
];

export default function AddUserScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [dept, setDept] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [role, setRole] = useState("Manager");
  const [image, setImage] = useState<string | null>(null); // <--- Image state
  const [perms, setPerms] = useState<Record<string, boolean>>(
    Object.fromEntries(PERMISSIONS.map((p) => [p.key, p.default])),
  );

  // Image Picker Function
  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== "granted") {
      Alert.alert(
        "Permission Required",
        "Sorry, we need camera roll permissions to make this work!",
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const initials =
    fullName
      .trim()
      .split(" ")
      .filter(Boolean)
      .map((w) => w[0].toUpperCase())
      .slice(0, 2)
      .join("") || "+";

  const togglePerm = (key: string) =>
    setPerms((prev) => ({ ...prev, [key]: !prev[key] }));

  const handleCreate = () => {
    if (!fullName.trim() || !email.trim() || !password.trim()) {
      Alert.alert("Missing Info", "Please fill in name, email and password.");
      return;
    }
    if (password !== confirm) {
      Alert.alert("Password Mismatch", "Passwords do not match.");
      return;
    }
    Alert.alert("Success", `${fullName} has been added as ${role}.`, [
      { text: "OK", onPress: () => router.back() },
    ]);
  };

  /* -------- Sub-components -------- */
  const SectionLabel = ({ title }: { title: string }) => (
    <Text
      style={{
        fontSize: 11,
        fontWeight: "700",
        color: "#00612c",
        letterSpacing: 1.2,
        textTransform: "uppercase",
        marginBottom: 8,
        marginTop: 4,
        paddingLeft: 2,
      }}
    >
      {title}
    </Text>
  );

  const FieldInput = ({
    label,
    value,
    onChange,
    placeholder,
    keyboardType = "default",
    secureTextEntry = false,
    autoCapitalize = "words",
  }: any) => (
    <View
      style={{
        backgroundColor: "#ffffff",
        borderRadius: 14,
        paddingHorizontal: 16,
        paddingVertical: 12,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: "#e0e8e2",
      }}
    >
      <Text
        style={{
          fontSize: 11,
          fontWeight: "600",
          color: "#6f7a6e",
          marginBottom: 4,
        }}
      >
        {label}
      </Text>
      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor="#b0bcb3"
        keyboardType={keyboardType}
        secureTextEntry={secureTextEntry}
        autoCapitalize={autoCapitalize}
        style={{
          fontSize: 15,
          color: "#1a2e1f",
          fontWeight: "500",
          padding: 0,
          margin: 0,
        }}
      />
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: "#f6faf7" }}>
      <TopAppBar label="Add New User" showBack />

      <ScrollView
        contentContainerStyle={{
          paddingTop: insets.top + SCROLL_TOP_OFFSET,
          paddingBottom: 60,
          paddingHorizontal: 20,
        }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Avatar Section (Updated with Image Picker) */}
        <View style={{ alignItems: "center", marginVertical: 24 }}>
          <TouchableOpacity
            onPress={pickImage}
            activeOpacity={0.7}
            style={{
              width: 90,
              height: 90,
              borderRadius: 30,
              backgroundColor: "#e6f4ec",
              borderWidth: 2,
              borderColor: "#007d3a",
              borderStyle: image ? "solid" : "dashed",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}
          >
            {image ? (
              <Image
                source={{ uri: image }}
                style={{ width: "100%", height: "100%" }}
              />
            ) : (
              <Text
                style={{
                  fontSize: initials === "+" ? 30 : 24,
                  fontWeight: "800",
                  color: "#007d3a",
                }}
              >
                {initials}
              </Text>
            )}

            {/* Overlay Icon when image exists to show it can be changed */}
            {image && (
              <View
                style={{
                  position: "absolute",
                  bottom: 0,
                  right: 0,
                  backgroundColor: "#007d3a",
                  padding: 4,
                  borderTopLeftRadius: 10,
                }}
              >
                <MaterialIcons name="edit" size={14} color="white" />
              </View>
            )}
          </TouchableOpacity>
          <Text
            style={{
              marginTop: 8,
              fontSize: 12,
              color: "#6f7a6e",
              fontWeight: "500",
            }}
          >
            {image ? "Change Photo" : "Tap to upload photo"}
          </Text>
        </View>

        {/* Personal Info */}
        <SectionLabel title="Personal Info" />
        <FieldInput
          label="Full Name"
          value={fullName}
          onChange={setFullName}
          placeholder="e.g. Emily Johnson"
        />
        <FieldInput
          label="Email"
          value={email}
          onChange={setEmail}
          placeholder="emily@verdanttrace.com"
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <FieldInput
          label="Phone"
          value={phone}
          onChange={setPhone}
          placeholder="+92 300 0000000"
          keyboardType="phone-pad"
          autoCapitalize="none"
        />
        <FieldInput
          label="Department"
          value={dept}
          onChange={setDept}
          placeholder="e.g. Operations"
        />

        {/* Role */}
        <View style={{ marginTop: 8 }}>
          <SectionLabel title="Role" />
          <View style={{ flexDirection: "row", gap: 8, marginBottom: 16 }}>
            {ROLES.map((r) => {
              const active = role === r;
              const s = ROLE_STYLES[r];
              return (
                <TouchableOpacity
                  key={r}
                  onPress={() => setRole(r)}
                  style={{
                    paddingVertical: 9,
                    paddingHorizontal: 20,
                    borderRadius: 100,
                    backgroundColor: active ? s.bg : "#ffffff",
                    borderWidth: active ? 1.5 : 1,
                    borderColor: active ? s.border : "#d5ddd6",
                  }}
                >
                  <Text
                    style={{
                      fontSize: 13,
                      fontWeight: "700",
                      color: active ? s.text : "#6f7a6e",
                    }}
                  >
                    {r}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Permissions */}
        <SectionLabel title="Permissions" />
        <View
          style={{
            backgroundColor: "#ffffff",
            borderRadius: 16,
            borderWidth: 1,
            borderColor: "#e0e8e2",
            marginBottom: 16,
            overflow: "hidden",
          }}
        >
          {PERMISSIONS.map((p, i) => (
            <View
              key={p.key}
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                paddingHorizontal: 16,
                paddingVertical: 14,
                borderBottomWidth: i < PERMISSIONS.length - 1 ? 0.5 : 0,
                borderBottomColor: "#e8ece9",
              }}
            >
              <View style={{ flex: 1 }}>
                <Text
                  style={{ fontSize: 14, fontWeight: "600", color: "#1a2e1f" }}
                >
                  {p.label}
                </Text>
                <Text style={{ fontSize: 12, color: "#6f7a6e", marginTop: 2 }}>
                  {p.desc}
                </Text>
              </View>
              <Switch
                value={perms[p.key]}
                onValueChange={() => togglePerm(p.key)}
                trackColor={{ false: "#d5ddd6", true: "#007d3a" }}
                thumbColor="#ffffff"
              />
            </View>
          ))}
        </View>

        {/* Password */}
        <SectionLabel title="Password" />
        <FieldInput
          label="Set Password"
          value={password}
          onChange={setPassword}
          placeholder="Min. 8 characters"
          secureTextEntry
          autoCapitalize="none"
        />
        <FieldInput
          label="Confirm Password"
          value={confirm}
          onChange={setConfirm}
          placeholder="Re-enter password"
          secureTextEntry
          autoCapitalize="none"
        />

        {/* Create Button */}
        <TouchableOpacity
          onPress={handleCreate}
          activeOpacity={0.85}
          style={{ marginTop: 8, borderRadius: 16, overflow: "hidden" }}
        >
          <LinearGradient
            colors={["#007d3a", "#00612c"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{
              borderRadius: 16,
              paddingVertical: 16,
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "row",
              gap: 8,
            }}
          >
            <MaterialIcons name="person-add" size={20} color="white" />
            <Text
              style={{
                color: "white",
                fontSize: 16,
                fontWeight: "700",
                letterSpacing: -0.2,
              }}
            >
              Create User
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
