// app/(tabs)/_layout.tsx

import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/Colors';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        // ✨ ใส่บรรทัดนี้เพื่อซ่อน Header (แถบด้านบน) ของทุกหน้าจอ
        headerShown: false, 
        
        tabBarActiveTintColor: Colors.primary,
        tabBarStyle: {
          backgroundColor: '#fff',
          borderTopWidth: 1,
          borderTopColor: Colors.border,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'My Diary',
          tabBarIcon: ({ color }) => <Ionicons name="book" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="write"
        options={{
          title: 'New Memory',
          tabBarIcon: ({ color }) => <Ionicons name="pencil" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="manage"
        options={{
          title: 'Manage',
          tabBarIcon: ({ color }) => <Ionicons name="trash" size={24} color={color} />,
        }}
      />
    </Tabs>
  );
}