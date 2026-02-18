import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useIsFocused } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';

import {
  Dimensions,
  FlatList, Image,
  SafeAreaView, StatusBar,
  StyleSheet, Text,
  TouchableOpacity,
  View
} from 'react-native';

const { width } = Dimensions.get('window');

export default function MenuScreen() {
  const [foods, setFoods] = useState<any[]>([]);
  const isFocused = useIsFocused();

  useEffect(() => {
    if (isFocused) {
      loadFoods();
    }
  }, [isFocused]);

  const loadFoods = async () => {
    try {
      // ใช้ Key: @restaurant_data ให้ตรงกับหน้า Add/Delete ของคุณ
      const storedFoods = await AsyncStorage.getItem('@restaurant_data'); 
      if (storedFoods) {
        setFoods(JSON.parse(storedFoods));
      } else {
        setFoods([]);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const renderItem = ({ item }: { item: any }) => (
    <TouchableOpacity activeOpacity={0.9} style={styles.card}>
      <View style={styles.imageWrapper}>
        <Image
          source={{ uri: item.imageLink || 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=1000&auto=format&fit=crop' }}
          style={styles.foodImage}
        />
        <View style={styles.imageOverlay} />
      </View>
      
      <View style={styles.info}>
        <Text style={styles.categoryText}>EXCLUSIVE MENU</Text>
        <Text style={styles.foodName} numberOfLines={1}>{item.name}</Text>
        
        <View style={styles.footerRow}>
          <View style={styles.priceContainer}>
            <Text style={styles.currency}>THB</Text>
            <Text style={styles.foodPrice}>{item.price}</Text>
          </View>
          <View style={styles.detailBtn}>
            <Ionicons name="chevron-forward-outline" size={16} color="#D4AF37" />
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Top Decoration */}
      <View style={styles.goldLine} />

      <View style={styles.header}>
        <View>
          <Text style={styles.headerSubtitle}>WELCOME TO THE ELITE</Text>
          <Text style={styles.headerTitle}>The Collection</Text>
        </View>
        <TouchableOpacity style={styles.profileBtn}>
          <View style={styles.avatarBorder}>
             <Ionicons name="person" size={20} color="#D4AF37" />
          </View>
        </TouchableOpacity>
      </View>

      

      <FlatList
        data={foods}
        keyExtractor={(item) => item.id?.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="wine-outline" size={100} color="#333" />
            <Text style={styles.emptyText}>Empty Cellar</Text>
            <Text style={styles.emptySubText}>เริ่มต้นเพิ่มรายการอาหารระดับพรีเมียมของคุณ</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#141414' // พื้นหลังดำลึก
  },
  goldLine: {
    height: 3,
    backgroundColor: '#D4AF37', // สีทอง Champagne
    width: '100%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingTop: 30,
    paddingBottom: 20,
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
  profileBtn: {
    padding: 2,
  },
  avatarBorder: {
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
    backgroundColor: '#1E1E1E',
    borderRadius: 0, // สไตล์ Luxury มักใช้เหลี่ยมคมๆ หรือมนน้อยมาก
    marginBottom: 25,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderWidth: 1,
    borderColor: '#2A2A2A',
    // เงาแบบนุ่มนวล
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.4,
    shadowRadius: 15,
    elevation: 10,
  },
  imageWrapper: {
    position: 'relative',
  },
  foodImage: { 
    width: 90, 
    height: 90, 
    borderRadius: 2, // เหลี่ยมคมดูแพง
    backgroundColor: '#141414'
  },
  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(212, 175, 55, 0.05)', // ฉาบสีทองอ่อนๆ บนภาพ
    borderRadius: 2,
  },
  info: { 
    flex: 1, 
    marginLeft: 20,
    justifyContent: 'center'
  },
  categoryText: {
    fontSize: 9,
    color: '#888',
    letterSpacing: 2,
    marginBottom: 5,
  },
  foodName: { 
    fontSize: 18, 
    fontWeight: '400', 
    color: '#FFF', 
    marginBottom: 10,
    letterSpacing: 0.5
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceContainer: { 
    flexDirection: 'row', 
    alignItems: 'baseline' 
  },
  currency: { 
    fontSize: 10, 
    color: '#888', 
    fontWeight: '700', 
    marginRight: 4 
  },
  foodPrice: { 
    fontSize: 20, 
    color: '#D4AF37', 
    fontWeight: '300' 
  },
  detailBtn: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: { 
    alignItems: 'center', 
    marginTop: 100 
  },
  emptyText: { 
    fontSize: 20, 
    fontWeight: '300', 
    color: '#D4AF37', 
    marginTop: 20,
    letterSpacing: 2
  },
  emptySubText: { 
    fontSize: 12, 
    color: '#555', 
    marginTop: 8, 
    textAlign: 'center',
    letterSpacing: 0.5
  }
});