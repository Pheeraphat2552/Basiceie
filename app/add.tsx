import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  StatusBar,
} from 'react-native';

export default function AddScreen() {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [imageLink, setImageLink] = useState('');
  const router = useRouter();

  const handleSave = async () => {
    if (!name || !price) {
      Alert.alert('Exclusive Service', 'กรุณาระบุชื่อและราคาของเมนูพิเศษนี้');
      return;
    }

    try {
      const newItem = {
        id: Date.now().toString(), // ใช้ string เพื่อความชัวร์ใน FlatList
        name: name.trim(),
        price: price.trim(),
        imageLink: imageLink.trim() || 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=1000&auto=format&fit=crop',
      };

      // *** จุดที่แก้ไข: เปลี่ยน Key ให้ตรงกับหน้า MenuScreen ***
      const STORAGE_KEY = '@restaurant_data';
      const existingData = await AsyncStorage.getItem(STORAGE_KEY);
      const menu = existingData ? JSON.parse(existingData) : [];

      menu.push(newItem);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(menu));

      Alert.alert('Success', 'เพิ่มรายการอาหารระดับพรีเมียมเรียบร้อยแล้ว');
      
      // ล้างค่าหลังจากบันทึก
      setName('');
      setPrice('');
      setImageLink('');
      
      // กลับไปหน้าก่อนหน้า (หรือหน้าหลัก)
      if (router.canGoBack()) {
        router.back();
      } else {
        router.replace('/');
      }
    } catch (e) {
      Alert.alert('Error', 'ไม่สามารถเข้าถึงฐานข้อมูลได้ในขณะนี้');
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1, backgroundColor: '#141414' }}
    >
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        
        <View style={styles.goldBar} />

        <View style={styles.headerContainer}>
          <Text style={styles.headerSubtitle}>CURATE YOUR COLLECTION</Text>
          <Text style={styles.headerTitle}>เพิ่มเมนูหรู</Text>
          <View style={styles.titleDivider} />
        </View>

        <View style={styles.card}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>DISH NAME</Text>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="เช่น Wagyu Beef Steak"
              placeholderTextColor="#555"
              selectionColor="#D4AF37"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>VALUATION (THB)</Text>
            <TextInput
              style={styles.input}
              value={price}
              onChangeText={setPrice}
              keyboardType="numeric"
              placeholder="0"
              placeholderTextColor="#555"
              selectionColor="#D4AF37"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>IMAGE URL (OPTIONAL)</Text>
            <TextInput
              style={styles.input}
              value={imageLink}
              onChangeText={setImageLink}
              placeholder="ใส่ลิงก์ภาพ"
              placeholderTextColor="#555"
              selectionColor="#D4AF37"
              autoCapitalize="none"
            />
          </View>

          <TouchableOpacity style={styles.button} onPress={handleSave} activeOpacity={0.7}>
            <Text style={styles.buttonText}>CONFIRM SELECTION</Text>
            <Ionicons name="chevron-forward" size={18} color="#1A1A1A" />
          </TouchableOpacity>
        </View>

        <Text style={styles.footerNote}>Experience the art of fine dining.</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// ... styles เดิมของคุณ (สวยอยู่แล้วครับ)
const styles = StyleSheet.create({
  container: { padding: 30, backgroundColor: '#141414', flexGrow: 1 },
  goldBar: { height: 3, backgroundColor: '#D4AF37', width: 60, alignSelf: 'center', marginBottom: 40, marginTop: 20, borderRadius: 2 },
  headerContainer: { marginBottom: 40, alignItems: 'center' },
  headerTitle: { fontSize: 34, fontWeight: '300', color: '#FFFFFF', letterSpacing: 2 },
  headerSubtitle: { fontSize: 10, color: '#D4AF37', letterSpacing: 4, marginBottom: 10, fontWeight: '600' },
  titleDivider: { height: 1, width: 100, backgroundColor: '#333', marginTop: 20 },
  card: { backgroundColor: '#1E1E1E', padding: 25, borderWidth: 1, borderColor: '#2A2A2A', elevation: 10 },
  inputGroup: { marginBottom: 30 },
  label: { fontSize: 10, fontWeight: '700', color: '#888', letterSpacing: 2, marginBottom: 12 },
  input: { borderBottomWidth: 1, borderBottomColor: '#333', paddingVertical: 10, fontSize: 18, color: '#D4AF37', fontWeight: '300' },
  button: { backgroundColor: '#D4AF37', paddingVertical: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 10 },
  buttonText: { color: '#1A1A1A', fontWeight: '700', fontSize: 14, letterSpacing: 2, marginRight: 10 },
  footerNote: { textAlign: 'center', color: '#444', fontSize: 12, fontStyle: 'italic', marginTop: 40, marginBottom: 20 },
});