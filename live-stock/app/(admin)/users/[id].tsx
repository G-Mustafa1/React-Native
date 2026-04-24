import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Platform,
  Switch,
  Alert,
  Modal,
  Animated,
  Image,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter, useLocalSearchParams } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { TopAppBar } from '../../../components/TopAppBar';
import { SCROLL_TOP_OFFSET } from '../../../constants';


// ─── Mock user data (replace with real API/store) ────────────────────────────
const USERS_DB: Record<string, any> = {
  '1': { id: '1', name: 'James Dalton',  email: 'james.d@verdanttrace.com',    phone: '+92 321 1110001', dept: 'Administration', role: 'Admin',   active: true,  lastLogin: '2m ago',    initials: 'JD' },
  '2': { id: '2', name: 'Sarah Miller',  email: 's.miller@verdanttrace.com',   phone: '+92 321 5550172', dept: 'Operations',     role: 'Manager', active: true,  lastLogin: '1h ago',    initials: 'SM' },
  '3': { id: '3', name: 'Robert King',   email: 'r.king@verdanttrace.com',     phone: '+92 300 9990003', dept: 'Logistics',      role: 'Staff',   active: false, lastLogin: '4 days ago', initials: 'RK' },
};

const ROLES = ['Admin', 'Manager', 'Staff'];
const ROLE_STYLES: Record<string, { bg: string; text: string; border: string }> = {
  Admin:   { bg: '#fff8e1', text: '#7a5c00', border: '#f5c842' },
  Manager: { bg: '#e6f4ec', text: '#00612c', border: '#007d3a' },
  Staff:   { bg: '#e8eaf6', text: '#3949ab', border: '#7986cb' },
};
const PERMISSIONS = [
  { key: 'reports',   label: 'View Reports',     desc: 'Access analytics & exports'  },
  { key: 'orders',    label: 'Manage Orders',     desc: 'Create & update orders'      },
  { key: 'inventory', label: 'Manage Inventory',  desc: 'Stock & product control'     },
  { key: 'finance',   label: 'Financial Access',  desc: 'View & approve payments'     },
  { key: 'users',     label: 'User Management',   desc: 'Add & remove staff members'  },
];

// ─── Main Screen ─────────────────────────────────────────────────────────────
export default function EditUserScreen() {
  const insets = useSafeAreaInsets();
  const router  = useRouter();
  const { id }  = useLocalSearchParams<{ id: string }>();

  const userData = USERS_DB[id ?? '1'] ?? USERS_DB['1'];

  const [activeTab,  setActiveTab]  = useState<'profile' | 'permissions'>('profile');
  const [name,       setName]       = useState(userData.name);
  const [email,      setEmail]      = useState(userData.email);
  const [phone,      setPhone]      = useState(userData.phone);
  const [dept,       setDept]       = useState(userData.dept);
  const [role,       setRole]       = useState(userData.role);
  const [isActive,   setIsActive]   = useState(userData.active);
  const [blockModal, setBlockModal] = useState(false);
  const [image,      setImage]      = useState<string | null>(null); // <--- Image state
  const [perms, setPerms] = useState<Record<string, boolean>>({
    reports:   true,
    orders:    true,
    inventory: false,
    finance:   false,
    users:     role === 'Admin',
  });

  const initials = name.trim().split(' ').filter(Boolean).map((w: string) => w[0].toUpperCase()).slice(0, 2).join('') || '??';
  const togglePerm = (key: string) => setPerms(prev => ({ ...prev, [key]: !prev[key] }));

  const handleSave = () => {
    Alert.alert('Saved!', `${name}'s profile has been updated.`, [
      { text: 'OK', onPress: () => router.back() },
    ]);
  };

  const handleBlock = () => {
    setIsActive(false);
    setBlockModal(false);
    Alert.alert('User Blocked', `${name} no longer has access to the app.`);
  };

  const pickImage = async () => {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
      if (status !== 'granted') {
        Alert.alert("Permission Required", "Sorry, we need camera roll permissions to make this work!");
        return;
      }
  
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.7,
      });
  
      if (!result.canceled) {
        setImage(result.assets[0].uri);
      }
    };

  const handleUnblock = () => {
    setIsActive(true);
    Alert.alert('User Unblocked', `${name} can now log in again.`);
  };

  // ── Reusable UI ─────────────────────────────────────────────────────────────
  const SectionLabel = ({ title, danger = false }: { title: string; danger?: boolean }) => (
    <Text style={{
      fontSize: 11, fontWeight: '700',
      color: danger ? '#c0392b' : '#00612c',
      letterSpacing: 1.2, textTransform: 'uppercase',
      marginBottom: 8, marginTop: 4, paddingLeft: 2,
    }}>{title}</Text>
  );

  const FieldInput = ({ label, value, onChange, placeholder, keyboardType = 'default', autoCapitalize = 'words' }: any) => (
    <View style={{
      backgroundColor: '#ffffff', borderRadius: 14,
      paddingHorizontal: 16, paddingVertical: 12,
      marginBottom: 10, borderWidth: 1, borderColor: '#e0e8e2',
    }}>
      <Text style={{ fontSize: 11, fontWeight: '600', color: '#6f7a6e', marginBottom: 4 }}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor="#b0bcb3"
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        style={{ fontSize: 15, color: '#1a2e1f', fontWeight: '500', padding: 0, margin: 0 }}
      />
    </View>
  );

  // ── Profile Tab ──────────────────────────────────────────────────────────────
  const ProfileTab = () => (
    <>
      {/* Avatar */}
      <View style={{ alignItems: 'center', marginBottom: 20 }}>
        <TouchableOpacity
          onPress={pickImage}
          activeOpacity={0.7}
          style={{
            width: 90, height: 90, borderRadius: 30,
            backgroundColor: '#e6f4ec',
            borderWidth: 2, borderColor: '#007d3a', borderStyle: image ? 'solid' : 'dashed',
            alignItems: 'center', justifyContent: 'center',
            overflow: 'hidden'
          }}
        >
          {image ? (
            <Image source={{ uri: image }} style={{ width: '100%', height: '100%' }} />
          ) : (
            <Text style={{ fontSize: 24, fontWeight: '800', color: '#007d3a' }}>{initials}</Text>
          )}
          {image && (
            <View style={{ position: 'absolute', bottom: 0, right: 0, backgroundColor: '#007d3a', padding: 4, borderTopLeftRadius: 10 }}>
              <MaterialIcons name="edit" size={14} color="white" />
            </View>
          )}
        </TouchableOpacity>
        <Text style={{ marginTop: 8, fontSize: 12, color: '#6f7a6e', fontWeight: '500' }}>
          {image ? 'Change Photo' : 'Tap to upload photo'}
        </Text>
      </View>

      {/* Last login */}
      <View style={{
        flexDirection: 'row', alignItems: 'center', gap: 8,
        backgroundColor: '#e6f4ec', borderRadius: 10,
        paddingHorizontal: 14, paddingVertical: 10, marginBottom: 16,
      }}>
        <MaterialIcons name="access-time" size={16} color="#007d3a" />
        <Text style={{ fontSize: 12, color: '#00612c', fontWeight: '500' }}>
          Last login: {userData.lastLogin} · Account ID #{id}
        </Text>
      </View>

      <SectionLabel title="Personal Info" />
      <FieldInput label="Full Name"  value={name}  onChange={setName}  placeholder="Full name" />
      <FieldInput label="Email"      value={email} onChange={setEmail} placeholder="Email address" keyboardType="email-address" autoCapitalize="none" />
      <FieldInput label="Phone"      value={phone} onChange={setPhone} placeholder="Phone number" keyboardType="phone-pad" autoCapitalize="none" />
      <FieldInput label="Department" value={dept}  onChange={setDept}  placeholder="Department" />

      {/* Role */}
      <View style={{ marginTop: 8 }}>
        <SectionLabel title="Role" />
        <View style={{ flexDirection: 'row', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
          {ROLES.map(r => {
            const active = role === r;
            const s = ROLE_STYLES[r];
            return (
              <TouchableOpacity
                key={r}
                onPress={() => setRole(r)}
                style={{
                  paddingVertical: 9, paddingHorizontal: 20, borderRadius: 100,
                  backgroundColor: active ? s.bg : '#ffffff',
                  borderWidth: active ? 1.5 : 1,
                  borderColor: active ? s.border : '#d5ddd6',
                }}
              >
                <Text style={{ fontSize: 13, fontWeight: '700', color: active ? s.text : '#6f7a6e' }}>{r}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Account Status */}
      <SectionLabel title="Account Status" />
      <View style={{
        backgroundColor: '#ffffff', borderRadius: 16,
        borderWidth: 1, borderColor: '#e0e8e2', marginBottom: 16, overflow: 'hidden',
      }}>
        <View style={{
          flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
          paddingHorizontal: 16, paddingVertical: 14,
        }}>
          <View>
            <Text style={{ fontSize: 14, fontWeight: '600', color: '#1a2e1f' }}>Account Active</Text>
            <View style={{
              marginTop: 5, alignSelf: 'flex-start',
              paddingHorizontal: 10, paddingVertical: 4, borderRadius: 100,
              backgroundColor: isActive ? '#e6f4ec' : '#fff0f0',
            }}>
              <Text style={{ fontSize: 11, fontWeight: '700', color: isActive ? '#007d3a' : '#c0392b' }}>
                {isActive ? '● Active' : '● Blocked'}
              </Text>
            </View>
          </View>
          <Switch
            value={isActive}
            onValueChange={val => {
              if (!val) setBlockModal(true);
              else handleUnblock();
            }}
            trackColor={{ false: '#d5ddd6', true: '#007d3a' }}
            thumbColor="#ffffff"
          />
        </View>
      </View>

      {/* Save */}
      <TouchableOpacity onPress={handleSave} activeOpacity={0.85} style={{ marginBottom: 12 }}>
        <LinearGradient
          colors={['#007d3a', '#00612c']}
          start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
          style={{
            borderRadius: 16, paddingVertical: 16,
            alignItems: 'center', justifyContent: 'center',
            flexDirection: 'row', gap: 8,
          }}
        >
          <MaterialIcons name="save" size={20} color="white" />
          <Text style={{ color: 'white', fontSize: 16, fontWeight: '700', letterSpacing: -0.2 }}>Save Changes</Text>
        </LinearGradient>
      </TouchableOpacity>

      {/* Divider */}
      <View style={{ height: 0.5, backgroundColor: '#e0e8e2', marginVertical: 16 }} />

      {/* Danger Zone */}
      <SectionLabel title="Danger Zone" danger />
      {isActive ? (
        <TouchableOpacity
          onPress={() => setBlockModal(true)}
          activeOpacity={0.85}
          style={{
            flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
            paddingVertical: 14, borderRadius: 16,
            backgroundColor: '#fff0f0', borderWidth: 1.5, borderColor: '#f5c0bc',
          }}
        >
          <MaterialIcons name="block" size={18} color="#c0392b" />
          <Text style={{ fontSize: 14, fontWeight: '700', color: '#c0392b' }}>Block User</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          onPress={handleUnblock}
          activeOpacity={0.85}
          style={{
            flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
            paddingVertical: 14, borderRadius: 16,
            backgroundColor: '#e6f4ec', borderWidth: 1.5, borderColor: '#a5d6a7',
          }}
        >
          <MaterialIcons name="check-circle" size={18} color="#2e7d32" />
          <Text style={{ fontSize: 14, fontWeight: '700', color: '#2e7d32' }}>Unblock User</Text>
        </TouchableOpacity>
      )}
    </>
  );

  // ── Permissions Tab ──────────────────────────────────────────────────────────
  const PermissionsTab = () => (
    <>
      <View style={{
        flexDirection: 'row', alignItems: 'center', gap: 8,
        backgroundColor: '#e6f4ec', borderRadius: 10,
        paddingHorizontal: 14, paddingVertical: 10, marginBottom: 16,
      }}>
        <MaterialIcons name="lock" size={16} color="#007d3a" />
        <Text style={{ fontSize: 12, color: '#00612c', fontWeight: '500' }}>
          {role} role — adjust access permissions
        </Text>
      </View>

      <SectionLabel title="Access Permissions" />
      <View style={{
        backgroundColor: '#ffffff', borderRadius: 16,
        borderWidth: 1, borderColor: '#e0e8e2', marginBottom: 16, overflow: 'hidden',
      }}>
        {PERMISSIONS.map((p, i) => (
          <View key={p.key} style={{
            flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
            paddingHorizontal: 16, paddingVertical: 14,
            borderBottomWidth: i < PERMISSIONS.length - 1 ? 0.5 : 0,
            borderBottomColor: '#e8ece9',
          }}>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 14, fontWeight: '600', color: '#1a2e1f' }}>{p.label}</Text>
              <Text style={{ fontSize: 12, color: '#6f7a6e', marginTop: 2 }}>{p.desc}</Text>
            </View>
            <Switch
              value={perms[p.key]}
              onValueChange={() => togglePerm(p.key)}
              trackColor={{ false: '#d5ddd6', true: '#007d3a' }}
              thumbColor="#ffffff"
            />
          </View>
        ))}
      </View>

      <TouchableOpacity onPress={handleSave} activeOpacity={0.85}>
        <LinearGradient
          colors={['#007d3a', '#00612c']}
          start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
          style={{
            borderRadius: 16, paddingVertical: 16,
            alignItems: 'center', justifyContent: 'center',
            flexDirection: 'row', gap: 8,
          }}
        >
          <MaterialIcons name="save" size={20} color="white" />
          <Text style={{ color: 'white', fontSize: 16, fontWeight: '700', letterSpacing: -0.2 }}>Save Permissions</Text>
        </LinearGradient>
      </TouchableOpacity>
    </>
  );

  // ── Block Confirmation Modal ─────────────────────────────────────────────────
  const BlockModal = () => (
    <Modal transparent visible={blockModal} animationType="fade" onRequestClose={() => setBlockModal(false)}>
      <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24 }}>
        <View style={{
          backgroundColor: '#ffffff', borderRadius: 24, padding: 24,
          width: '100%', shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 30,
        }}>
          {/* Icon */}
          <View style={{
            width: 60, height: 60, borderRadius: 18,
            backgroundColor: '#fff0f0', alignItems: 'center', justifyContent: 'center',
            alignSelf: 'center', marginBottom: 16,
          }}>
            <MaterialIcons name="block" size={30} color="#c0392b" />
          </View>

          <Text style={{ fontSize: 18, fontWeight: '800', color: '#1a2e1f', textAlign: 'center', marginBottom: 8 }}>
            Block {name}?
          </Text>
          <Text style={{ fontSize: 14, color: '#6f7a6e', textAlign: 'center', lineHeight: 21, marginBottom: 24 }}>
            They will immediately lose access to the app and all data. You can unblock them anytime.
          </Text>

          {/* Buttons */}
          <TouchableOpacity
            onPress={handleBlock}
            activeOpacity={0.85}
            style={{
              backgroundColor: '#c0392b', borderRadius: 14, paddingVertical: 14,
              alignItems: 'center', marginBottom: 10,
            }}
          >
            <Text style={{ color: 'white', fontSize: 15, fontWeight: '700' }}>Yes, Block User</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setBlockModal(false)}
            activeOpacity={0.85}
            style={{
              backgroundColor: '#f6faf7', borderRadius: 14, paddingVertical: 14,
              alignItems: 'center', borderWidth: 1, borderColor: '#e0e8e2',
            }}
          >
            <Text style={{ color: '#1a2e1f', fontSize: 15, fontWeight: '600' }}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );

  // ── Render ───────────────────────────────────────────────────────────────────
  return (
    <View style={{ flex: 1, backgroundColor: '#f6faf7' }}>
      <TopAppBar label="Edit User" showBack />
      <BlockModal />

      <ScrollView
        contentContainerStyle={{
          paddingTop: insets.top + SCROLL_TOP_OFFSET,
          paddingBottom: 60,
          paddingHorizontal: 20,
        }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Tab Bar */}
        <View style={{
          flexDirection: 'row', gap: 4, backgroundColor: '#d0eadb',
          borderRadius: 14, padding: 4, marginBottom: 20,
        }}>
          {(['profile', 'permissions'] as const).map(tab => (
            <TouchableOpacity
              key={tab}
              onPress={() => setActiveTab(tab)}
              style={{
                flex: 1, paddingVertical: 9, borderRadius: 11, alignItems: 'center',
                backgroundColor: activeTab === tab ? '#ffffff' : 'transparent',
              }}
            >
              <Text style={{
                fontSize: 13, fontWeight: '700',
                color: activeTab === tab ? '#00612c' : '#007d3a',
                opacity: activeTab === tab ? 1 : 0.6,
              }}>
                {tab === 'profile' ? 'Profile' : 'Permissions'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {activeTab === 'profile' ? <ProfileTab /> : <PermissionsTab />}
      </ScrollView>
    </View>
  );
}