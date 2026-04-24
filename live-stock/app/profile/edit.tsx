import { TopAppBar } from "@/components/TopAppBar";
import { MaterialIcons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    Image,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { SCROLL_TOP_OFFSET } from "../../constants";

const FormInput = ({ label, icon, ...props }: any) => {
  // Focus state handle karne ke liye
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={{ marginBottom: 20 }}>
      <Text
        style={{
          fontSize: 12,
          color: "#475569",
          marginBottom: 8,
          fontWeight: "700",
          textTransform: "uppercase",
          letterSpacing: 0.8,
          marginLeft: 4,
        }}
      >
        {label}
      </Text>

      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          backgroundColor: "#ffffff",
          borderRadius: 16,
          paddingHorizontal: 16,
          height: 60,
          borderWidth: 1.5,
          // Dynamic Border: Focus hone par brand color, warna neutral light gray
          borderColor: isFocused ? "#007d3a" : "#f1f5f9",

          // Shadow ko bhi focus par thoda enhance kar sakte hain
          shadowColor: isFocused ? "#007d3a" : "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: isFocused ? 0.1 : 0.03,
          shadowRadius: 4,
          elevation: isFocused ? 4 : 2,
        }}
      >
        <View
          style={{ width: 30, alignItems: "center", justifyContent: "center" }}
        >
          <MaterialIcons
            name={icon}
            size={22}
            color={isFocused ? "#007d3a" : "#64748b"} // Icon color bhi focus par change hoga
          />
        </View>

        <TextInput
          style={{
            flex: 1,
            height: "100%",
            marginLeft: 10,
            fontSize: 16,
            color: "#0f172a",
            textAlignVertical: "center",
            padding: 0,
            margin: 0,
            borderWidth: 0,
          }}
          placeholderTextColor="#94a3b8"
          selectionColor="#007d3a"
          // Focus Events
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...props}
        />
      </View>
    </View>
  );
};

export default function EditProfile() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [name, setName] = useState("Rao Muhammad Shayan"); // Pre-filled for demo
  const [email, setEmail] = useState("shayan@example.com");
  const [phone, setPhone] = useState("+92 300 1234567");
  const [image, setImage] = useState<string | null>(null);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handleSave = () => {
    console.log("Profile updated:", { name, email, phone, image });
    router.back();
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#ffffff" }}>
      <TopAppBar label="Edit Profile" showBack />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          // Yahan hum Top Bar ke baad spacing add kar rahe hain
          contentContainerStyle={{
            paddingTop: insets.top + SCROLL_TOP_OFFSET,
            paddingHorizontal: 24,
            paddingBottom: insets.bottom + 20,
          }}
        >
          {/* Profile Picture Section */}
          <View style={{ alignItems: "center", marginBottom: 32 }}>
            <TouchableOpacity
              onPress={pickImage}
              activeOpacity={0.9}
              style={{
                width: 110,
                height: 110,
                borderRadius: 55,
                backgroundColor: "#f0fdf4",
                borderWidth: 2,
                borderColor: "#007d3a",
                padding: 3, // Ring effect
                justifyContent: "center",
                alignItems: "center",
                shadowColor: "#007d3a",
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.1,
                shadowRadius: 10,
                elevation: 4,
              }}
            >
              <View
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: 50,
                  overflow: "hidden",
                  backgroundColor: "#e2e8f0",
                }}
              >
                {image ? (
                  <Image
                    source={{ uri: image }}
                    style={{ width: "100%", height: "100%" }}
                  />
                ) : (
                  <View
                    style={{
                      flex: 1,
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    <MaterialIcons name="person" size={50} color="#007d3a" />
                  </View>
                )}
              </View>

              {/* Floating Camera Button */}
              <View
                style={{
                  position: "absolute",
                  bottom: 2,
                  right: 2,
                  backgroundColor: "#007d3a",
                  width: 32,
                  height: 32,
                  borderRadius: 16,
                  borderWidth: 3,
                  borderColor: "white",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <MaterialIcons name="camera-alt" size={16} color="white" />
              </View>
            </TouchableOpacity>

            <Text
              style={{
                marginTop: 12,
                fontSize: 14,
                color: "#007d3a",
                fontWeight: "700",
              }}
            >
              Tap to Change
            </Text>
          </View>

          {/* Form Fields */}
          <View style={{ marginBottom: 20 }}>
            <FormInput
              label="FULL NAME"
              icon="person-outline"
              placeholder="Your Name"
              value={name}
              onChangeText={setName}
            />
            <FormInput
              label="EMAIL ADDRESS"
              icon="mail-outline"
              placeholder="Email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
            />
            <FormInput
              label="PHONE NUMBER"
              icon="phone-android"
              placeholder="Phone"
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
            />
          </View>

          {/* Action Button */}
          <TouchableOpacity
            onPress={handleSave}
            activeOpacity={0.8}
            style={{
              backgroundColor: "#007d3a",
              paddingVertical: 16,
              borderRadius: 16,
              alignItems: "center",
              shadowColor: "#007d3a",
              shadowOffset: { width: 0, height: 6 },
              shadowOpacity: 0.2,
              shadowRadius: 12,
              elevation: 6,
              marginTop: 10,
              overflow: "hidden",
            }}
          >
            <Text
              style={{
                color: "white",
                fontSize: 16,
                fontWeight: "bold",
                letterSpacing: 0.5,
              }}
            >
              Save Changes
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
