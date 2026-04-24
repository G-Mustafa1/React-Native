import { MaterialIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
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
  Alert
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const handleLogin = () => {
    router.replace("/");
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-[#f6faf7]"
    >
      {/* Background Texture */}
      <View className="absolute inset-0 opacity-5">
        <Image
          source={{
            uri: "https://www.transparenttextures.com/patterns/leaf.png",
          }}
          className="w-full h-full"
          resizeMode="repeat"
        />
      </View>

      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: "center",
          paddingHorizontal: 24,
          paddingTop: insets.top + 20,
          paddingBottom: insets.bottom + 100, // Footer ke liye space
        }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View className="w-full max-w-sm self-center">
          {/* Logo Area */}
          <View className="items-center mb-8">
            <View
              className="w-20 h-20 bg-[#00612c] rounded-3xl items-center justify-center mb-5"
              style={{
                elevation: 10,
                shadowColor: "#00612c",
                shadowOpacity: 0.3,
                shadowRadius: 15,
              }}
            >
              <MaterialIcons name="pets" size={40} color="white" />
            </View>
            <Text className="text-[#00612c] text-3xl font-bold tracking-tight">
              Saylani LiveStock
            </Text>
            <Text className="text-gray-500 text-sm mt-1">
              Sustainable Livestock Management
            </Text>
          </View>

          {/* Login Card */}
          <View
            className="bg-white rounded-3xl p-7 shadow-sm border border-gray-100"
            style={{ elevation: 2 }}
          >
            <View className="mb-6">
              <Text className="text-gray-900 text-xl font-bold">
                Welcome back
              </Text>
              <Text className="text-gray-500 text-sm mt-1">
                Sign in to your account
              </Text>
            </View>

            <View>
              {/* Email Field */}
              <View className="mb-4">
                <Text className="text-gray-600 text-[11px] font-bold mb-2 ml-1 uppercase tracking-wider">
                  Email Address
                </Text>
                <View className="flex-row items-center bg-gray-50 border border-gray-100 rounded-2xl px-4 py-1">
                  <MaterialIcons name="mail" size={20} color="#94a3b8" />
                  <TextInput
                    className="flex-1 h-12 ml-3 text-gray-800"
                    placeholder="name@welfare.org"
                    placeholderTextColor="#94a3b8"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={email}
                    onChangeText={setEmail}
                  />
                </View>
              </View>

              {/* Password Field */}
              <View className="mb-5">
                <View className="flex-row justify-between mb-2 px-1">
                  <Text className="text-gray-600 text-[11px] font-bold uppercase tracking-wider">
                    Password
                  </Text>
                  <TouchableOpacity>
                    <Text className="text-[#00612c] text-[11px] font-bold">
                      Forgot?
                    </Text>
                  </TouchableOpacity>
                </View>
                <View className="flex-row items-center bg-gray-50 border border-gray-100 rounded-2xl px-4 py-1">
                  <MaterialIcons name="lock" size={20} color="#94a3b8" />
                  <TextInput
                    className="flex-1 h-12 ml-3 text-gray-800"
                    placeholder="••••••••"
                    placeholderTextColor="#94a3b8"
                    secureTextEntry={!showPassword}
                    value={password}
                    onChangeText={setPassword}
                  />
                  <TouchableOpacity
                    onPress={() => setShowPassword(!showPassword)}
                  >
                    <MaterialIcons
                      name={showPassword ? "visibility" : "visibility-off"}
                      size={20}
                      color="#94a3b8"
                    />
                  </TouchableOpacity>
                </View>
              </View>

              {/* Remember Me */}
              <TouchableOpacity
                onPress={() => setRememberMe(!rememberMe)}
                className="flex-row items-center mb-6 ml-1"
              >
                <View
                  className={`w-5 h-5 rounded border ${rememberMe ? "bg-[#00612c] border-[#00612c]" : "border-gray-300"} items-center justify-center`}
                >
                  {rememberMe && (
                    <MaterialIcons name="check" size={14} color="white" />
                  )}
                </View>
                <Text className="ml-3 text-gray-600 text-sm">
                  Keep me signed in
                </Text>
              </TouchableOpacity>

              {/* Login Button */}
              <TouchableOpacity onPress={handleLogin} activeOpacity={0.9}>
                <LinearGradient
                  colors={["#00612c", "#007d3a"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  className="rounded-2xl py-4 items-center justify-center flex-row shadow-lg"
                >
                  <Text className="text-white font-bold text-base mr-2">
                    Login to System
                  </Text>
                  <MaterialIcons name="arrow-forward" size={18} color="white" />
                </LinearGradient>
              </TouchableOpacity>
            </View>

            {/* Footer inside card */}
            <View className="mt-8 pt-6 border-t border-gray-50 items-center">
              <Text className="text-gray-400 text-xs">
                New to the platform?
              </Text>
              <TouchableOpacity className="mt-2">
                <Text className="text-[#00612c] font-bold">Request Access</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Persistent Footer */}
      <View className="absolute bottom-6 w-full items-center">
        <Text className="text-gray-400 text-[10px] font-bold tracking-widest uppercase">
          Saylani Welfare International Trust
        </Text>
        <Text className="text-gray-300 text-[9px] mt-1 uppercase tracking-tighter">
          © 2024 Pastoral Management System
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
}
