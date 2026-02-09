/**
 * Component: DiaryCard
 * วัตถุประสงค์: แสดงผลไดอารี่ในรูปแบบการ์ด พร้อมจัดการรูปภาพไม่ให้ล้นขอบ
 */

import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons'; 
import { Colors } from '@/constants/Colors';
import { DiaryEntry } from '@/constants/Types'; 

interface Props {
  data: DiaryEntry; 
  onDelete?: (id: number) => void; 
}

export default function DiaryCard({ data, onDelete }: Props) {
  return (
    <View style={styles.card}>
      {/* ส่วนหัวของการ์ด */}
      <View style={styles.headerRow}>
        <View style={styles.dateTag}>
          <Text style={styles.dateText}>{data.date}</Text>
        </View>
        
        <View style={styles.actions}>
          <Text style={styles.mood}>{data.mood || '😊'}</Text>
          {onDelete && (
            <TouchableOpacity onPress={() => onDelete(data.id)} style={styles.deleteBtn}>
              <Ionicons name="trash-outline" size={18} color={Colors.danger} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* ✨ ส่วนแสดงรูปภาพ: ปรับปรุงการแสดงผลไม่ให้ล้น */}
      {data.imageUrl ? (
        <Image 
          source={{ uri: data.imageUrl }} 
          style={styles.image} 
          resizeMode="cover" // ให้รูปเต็มช่องโดยไม่เสียสัดส่วน
        />
      ) : null}

      {/* ส่วนแสดงเนื้อหาข้อความ */}
      <View style={styles.content}>
        <Text style={styles.title}>{data.title}</Text>
        <Text style={styles.body} numberOfLines={3}>{data.content}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    borderRadius: 20, 
    marginBottom: 16,
    // ✨ เพิ่ม overflow เพื่อสั่งให้ตัดส่วนรูปภาพที่ล้นมุมโค้งออกมา
    overflow: 'hidden', 
    padding: 16,
    shadowColor: '#FF8FAB',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#FFF5F7'
  },
  headerRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: 12 
  },
  dateTag: { 
    backgroundColor: Colors.background, 
    paddingHorizontal: 10, 
    paddingVertical: 4, 
    borderRadius: 10 
  },
  dateText: { 
    fontSize: 12, 
    color: Colors.primary, 
    fontWeight: 'bold' 
  },
  actions: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 10 
  },
  mood: { 
    fontSize: 24 
  },
  deleteBtn: { 
    padding: 4 
  },
  image: { 
    width: '100%', 
    height: 180, // ปรับความสูงให้พอดีกับหน้าจอ
    borderRadius: 12, // มุมโค้งของรูปภาพ
    marginBottom: 12,
    backgroundColor: '#f9f9f9' // สีพื้นหลังระหว่างรอโหลดรูป
  },
  content: { 
    paddingHorizontal: 4 
  },
  title: { 
    fontSize: 18, 
    fontWeight: 'bold', 
    color: Colors.text, 
    marginBottom: 6 
  },
  body: { 
    fontSize: 14, 
    color: '#666', 
    lineHeight: 22 
  },
});