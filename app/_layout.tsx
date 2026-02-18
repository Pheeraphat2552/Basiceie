import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { View, Platform } from 'react-native';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        // ส่วนของ Header
        headerStyle: {
          backgroundColor: '#141414', // พื้นหลัง Header สีดำ
          elevation: 0, // ลบเงาบน Android
          shadowOpacity: 0, // ลบเงาบน iOS
        },
        headerTintColor: '#D4AF37', // สีปุ่มย้อนกลับและชื่อ Header
        headerTitleStyle: {
          fontWeight: '300',
          letterSpacing: 2,
          fontSize: 18,
        },
        
        // ส่วนของ Tab Bar (ด้านล่าง)
        tabBarStyle: {
          backgroundColor: '#141414', // พื้นหลังแถบเมนู
          borderTopWidth: 1,
          borderTopColor: '#2A2A2A', // เส้นขอบด้านบนบางๆ
          height: Platform.OS === 'ios' ? 90 : 70, // ปรับความสูงให้เหมาะสม
          paddingBottom: Platform.OS === 'ios' ? 30 : 10,
          paddingTop: 10,
        },
        tabBarActiveTintColor: '#D4AF37', // สีเมื่อเลือก (ทอง)
        tabBarInactiveTintColor: '#555',  // สีเมื่อไม่ได้เลือก (เทา)
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '600',
          letterSpacing: 1,
          marginBottom: 5,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'THE COLLECTION',
          headerTitle: 'ELITE MENU',
          tabBarLabel: 'MENU',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons 
              name={focused ? "restaurant" : "restaurant-outline"} 
              size={22} 
              color={color} 
            />
          ),
        }}
      />
      
      <Tabs.Screen
        name="add"
        options={{
          title: 'CURATE',
          headerTitle: 'ADD NEW DISH',
          tabBarLabel: 'ADD',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons 
              name={focused ? "add-circle" : "add-circle-outline"} 
              size={22} 
              color={color} 
            />
          ),
        }}
      />

      <Tabs.Screen
        name="delete"
        options={{
          title: 'MANAGE',
          headerTitle: 'MANAGE SELECTION',
          tabBarLabel: 'DELETE',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons 
              name={focused ? "trash" : "trash-outline"} 
              size={22} 
              color={color} 
            />
          ),
        }}
      />
    </Tabs>
  );
}