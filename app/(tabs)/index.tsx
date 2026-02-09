/**
 * หน้าจอ: HomeScreen
 * วัตถุประสงค์: แสดงรายการไดอารี่ และดักจับการกลับมาที่หน้าจอนี้เพื่อโหลดข้อมูลใหม่
 */

import { View, FlatList, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from 'expo-router'; // ✨ ดึงตัวจัดการ Navigation มาใช้
import { useEffect } from 'react'; // ✨ ใช้ useEffect พื้นฐานตามที่อาจารย์สอน
import DiaryCard from '@/components/DiaryCard';
import { useDiaries } from '@/hooks/useDiaries';
import { Colors } from '@/constants/Colors';

export default function HomeScreen() {
  // ดึงข้อมูลและฟังก์ชันโหลดข้อมูลมาจาก Hook
  const { diaries, loadDiaries } = useDiaries();
  
  // สร้างตัวแปร navigation เพื่อใช้ดักฟังเหตุการณ์การเปลี่ยนหน้า
  const navigation = useNavigation();

  /**
   * ✨ วิธีการแก้ปัญหา: ใช้ useEffect ดักฟังเหตุการณ์ 'focus'
   * focus คือเหตุการณ์ที่จะทำงานทุกครั้งที่หน้าจอนี้ปรากฏต่อหน้าผู้ใช้
   */
  useEffect(() => {
    // 1. สร้าง "ตัวดักฟัง" (Listener) ว่าถ้าหน้านี้ถูกเปิดขึ้นมา (focus) ให้ทำอะไร
    const unsubscribe = navigation.addListener('focus', () => {
      loadDiaries(); // สั่งให้โหลดข้อมูลใหม่จาก AsyncStorage ทันที
    });

    // 2. คืนค่าฟังก์ชันเพื่อยกเลิกการดักฟังเมื่อ Component ถูกทำลาย (Cleanup Function)
    return unsubscribe;
  }, [navigation]); // จะทำงานใหม่ถ้าตัวแปร navigation มีการเปลี่ยนแปลง

  return (
    <SafeAreaView style={styles.container}>
      {/* ส่วนหัวแสดงชื่อแอป */}
      <Text style={styles.header}>✨ My Memories</Text> 
      
      {/* รายการแสดงผลไดอารี่ */}
      <FlatList
        data={diaries}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <DiaryCard data={item} />
        )}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>No diaries yet... Start writing! ✍️</Text>
          </View>
        }
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: Colors.background, 
    paddingHorizontal: 20 
  },
  header: { 
    fontSize: 28, 
    fontWeight: 'bold', 
    color: Colors.primary, 
    marginVertical: 20 
  },
  emptyBox: { 
    marginTop: 50, 
    alignItems: 'center' 
  },
  emptyText: { 
    color: Colors.date, 
    fontSize: 16 
  },
});