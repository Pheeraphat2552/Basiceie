import React, { useState, useEffect } from 'react';
import { 
  View, Text, FlatList, TouchableOpacity, StyleSheet, 
  Alert, SafeAreaView, StatusBar, Dimensions 
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';
import { useIsFocused } from '@react-navigation/native';

const { width } = Dimensions.get('window');

// กำหนด Key ให้ตรงกับหน้าอื่นๆ
const STORAGE_KEY = '@restaurant_data';

export default function DeleteScreen() {
  const [foods, setFoods] = useState<any[]>([]);
  const isFocused = useIsFocused();

  const loadFoods = async () => {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY);
      if (data) {
        setFoods(JSON.parse(data));
      } else {
        setFoods([]);
      }
    } catch (e) {
      console.error("Load Error:", e);
    }
  };

  // ดึงข้อมูลใหม่ทุกครั้งที่หน้าจอถูก Focus (กลับมาที่หน้านี้)
  useEffect(() => { 
    if (isFocused) loadFoods(); 
  }, [isFocused]);

  const confirmDelete = (id: string | number, name: string) => {
    Alert.alert(
      "CONFIRM REMOVAL",
      `คุณแน่ใจหรือไม่ว่าต้องการลบ "${name}" ออกจากคอลเลกชันพิเศษนี้?`,
      [
        { text: "CANCEL", style: "cancel" },
        { 
          text: "DELETE", 
          style: "destructive", 
          onPress: () => deleteItem(id) 
        }
      ],
      { cancelable: true }
    );
  };

  const deleteItem = async (id: string | number) => {
    try {
      const updatedMenu = foods.filter(item => item.id !== id);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedMenu));
      setFoods(updatedMenu);
      // Optional: สั่นแจ้งเตือนเบาๆ หรือ Toast แจ้งว่าลบแล้ว
    } catch (e) {
      Alert.alert("Error", "ไม่สามารถลบข้อมูลได้ในขณะนี้");
    }
  };

  const renderItem = ({ item, index }: { item: any, index: number }) => (
    <View style={styles.card}>
      <View style={styles.cardContent}>
        <View style={styles.indexBadge}>
          <Text style={styles.indexText}>{(index + 1).toString().padStart(2, '0')}</Text>
        </View>
        <View style={styles.textGroup}>
          <Text style={styles.itemText} numberOfLines={1}>{item.name}</Text>
          <View style={styles.priceRow}>
            <Text style={styles.currency}>THB</Text>
            <Text style={styles.itemPrice}>{item.price}</Text>
          </View>
        </View>
      </View>
      
      <TouchableOpacity 
        style={styles.deleteCircle} 
        onPress={() => confirmDelete(item.id, item.name)}
        activeOpacity={0.5}
      >
        <Ionicons name="trash-outline" size={20} color="#FF7675" />
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <View style={styles.goldLine} />

      <View style={styles.header}>
        <View>
          <Text style={styles.headerSubtitle}>MANAGEMENT UNIT</Text>
          <Text style={styles.headerTitle}>Curate Menu</Text>
        </View>
        <View style={styles.headerIcon}>
          <Ionicons name="diamond-outline" size={24} color="#D4AF37" />
        </View>
      </View>

      <FlatList
        data={foods}
        keyExtractor={(item, index) => item.id?.toString() || index.toString()}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={renderItem}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="archive-outline" size={80} color="#333" />
            <Text style={styles.emptyText}>Empty Collection</Text>
            <Text style={styles.emptySubText}>ไม่มีรายการอาหารให้จัดการในขณะนี้</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#141414' // เปลี่ยนให้ดำสนิทเหมือนหน้าอื่น
  },
  goldLine: {
    height: 3,
    backgroundColor: '#D4AF37',
    width: '100%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 30,
    paddingBottom: 20,
    paddingHorizontal: 30,
  },
  headerTitle: { 
    fontSize: 32, 
    fontWeight: '300', 
    color: '#FFF',
    letterSpacing: 1,
  },
  headerSubtitle: { 
    fontSize: 10, 
    color: '#D4AF37', 
    letterSpacing: 3,
    marginBottom: 5,
    fontWeight: '600'
  },
  headerIcon: {
    width: 45,
    height: 45,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContent: { 
    padding: 25,
    paddingBottom: 100 
  },
  card: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    backgroundColor: '#1E1E1E',
    marginBottom: 15,
    padding: 20,
    borderWidth: 1,
    borderColor: '#2A2A2A',
    shadowColor: '#000',
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 5,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  indexBadge: {
    width: 35,
    height: 35,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
    borderRightWidth: 1,
    borderRightColor: '#333',
  },
  indexText: {
    color: '#555',
    fontWeight: '300',
    fontSize: 14,
  },
  textGroup: {
    flex: 1,
  },
  itemText: { 
    fontSize: 18, 
    fontWeight: '400', 
    color: '#FFF',
    letterSpacing: 0.5,
    marginBottom: 5,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  currency: {
    fontSize: 9,
    color: '#888',
    marginRight: 4,
    fontWeight: '700',
  },
  itemPrice: { 
    fontSize: 16, 
    color: '#D4AF37', 
    fontWeight: '300',
  },
  deleteCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 118, 117, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 118, 117, 0.2)',
  },
  emptyContainer: { 
    alignItems: 'center', 
    marginTop: 100 
  },
  emptyText: { 
    fontSize: 18, 
    color: '#D4AF37', 
    fontWeight: '300',
    letterSpacing: 2,
    marginTop: 20,
  },
  emptySubText: {
    fontSize: 12,
    color: '#555',
    marginTop: 8,
  }
});