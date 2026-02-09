/**
 * หน้าจอ: WriteScreen
 * วัตถุประสงค์: หน้าสำหรับเขียนบันทึกใหม่ โดยเน้นความสวยงามสม่ำเสมอของ UI
 */

import { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, ScrollView, Alert, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context'; // ✨ จัดการขอบจอให้สวยงาม
import { useRouter } from 'expo-router'; 
import { useDiaries } from '@/hooks/useDiaries'; 
import { Colors } from '@/constants/Colors'; 

// รายการ Emoji สำหรับเลือกอารมณ์
const MOODS = ['😊', '🥰', '🤣', '😭', '😡', '😴', '🤒'];

export default function WriteScreen() {
  const router = useRouter(); 
  const { addDiary } = useDiaries(); 

  // States สำหรับเก็บข้อมูลที่ผู้ใช้กรอก
  const [title, setTitle] = useState(''); 
  const [content, setContent] = useState(''); 
  const [imageUrl, setImageUrl] = useState(''); 
  const [selectedMood, setSelectedMood] = useState('😊'); 

  // ฟังก์ชันสำหรับการบันทึก
  const handleSave = async () => {
    // ตรวจสอบความครบถ้วนของข้อมูล
    if (!title.trim() || !content.trim()) {
      Alert.alert('ข้อมูลไม่ครบ', 'กรุณากรอกหัวข้อและรายละเอียดด้วยนะ');
      return; 
    }

    // ส่งข้อมูลไปบันทึกผ่าน Hook
    await addDiary({
      id: Date.now(), 
      date: new Date().toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric', 
        weekday: 'short' 
      }),
      title: title.trim(),
      content: content.trim(),
      imageUrl: imageUrl.trim() || undefined, 
      mood: selectedMood,
    });

    // ล้างค่าข้อมูลในหน้าจอ (Reset Form)
    setTitle('');
    setContent('');
    setImageUrl('');
    setSelectedMood('😊'); 

    // แจ้งเตือนและกลับหน้าหลัก
    Alert.alert('สำเร็จ', 'บันทึกความทรงจำเรียบร้อยแล้ว ✨');
    router.push('/'); 
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        
        {/* ✨ หัวข้อขนาดใหญ่ 28 เท่ากับหน้า My Memories เพื่อความต่อเนื่องของ UI */}
        <Text style={styles.header}>How are you feeling? ✨</Text>
        
        {/* ส่วนเลือกอารมณ์ประจำวัน */}
        <View style={styles.moodContainer}>
          {MOODS.map((mood) => (
            <TouchableOpacity 
              key={mood} 
              style={[
                styles.moodButton, 
                selectedMood === mood && styles.moodButtonActive
              ]}
              onPress={() => setSelectedMood(mood)}
            >
              <Text style={styles.moodText}>{mood}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* ช่องกรอกหัวข้อ (Title) */}
        <Text style={styles.label}>Title</Text>
        <TextInput 
          style={styles.input} 
          value={title} 
          onChangeText={setTitle} 
          placeholder="Topic of the day..." 
          placeholderTextColor="#C4C4C4"
        />

        {/* ช่องกรอก URL รูปภาพ */}
        <Text style={styles.label}>Image URL (Optional)</Text>
        <TextInput 
          style={styles.input} 
          value={imageUrl} 
          onChangeText={setImageUrl} 
          placeholder="https://..." 
          placeholderTextColor="#C4C4C4"
        />
        
        {/* แสดงภาพตัวอย่างทันทีที่ใส่ URL */}
        {imageUrl ? (
          <Image source={{ uri: imageUrl }} style={styles.previewImage} />
        ) : null}

        {/* ช่องกรอกเนื้อหาหลัก (Content) */}
        <Text style={styles.label}>Content</Text>
        <TextInput 
          style={[styles.input, styles.textArea]} 
          value={content} 
          onChangeText={setContent} 
          multiline 
          textAlignVertical="top" 
          placeholder="Write your story here..." 
          placeholderTextColor="#C4C4C4"
        />
      </ScrollView>

      {/* ปุ่มบันทึกที่ลอยอยู่ด้านล่างหน้าจอ */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Save Diary 💾</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: Colors.background 
  },
  scroll: { 
    paddingHorizontal: 20, 
    paddingBottom: 100 
  },
  header: { 
    fontSize: 28, // ปรับขนาดให้เท่ากับ My Memories
    fontWeight: 'bold', 
    color: Colors.primary, 
    marginVertical: 20 
  },
  moodContainer: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    marginBottom: 25 
  },
  moodButton: { 
    width: 40, 
    height: 40, 
    borderRadius: 20, 
    justifyContent: 'center', 
    alignItems: 'center',
    backgroundColor: Colors.card, 
    borderWidth: 1, 
    borderColor: Colors.border 
  },
  moodButtonActive: { 
    backgroundColor: Colors.moodSelected, 
    borderColor: Colors.primary, 
    transform: [{ scale: 1.1 }] 
  },
  moodText: { 
    fontSize: 20 
  },
  label: { 
    fontSize: 14, 
    color: Colors.text, 
    marginBottom: 8, 
    fontWeight: '600' 
  },
  input: { 
    backgroundColor: Colors.card, 
    borderRadius: 15, 
    padding: 15, 
    marginBottom: 20, 
    fontSize: 16, 
    borderWidth: 1, 
    borderColor: Colors.border, 
    color: Colors.text 
  },
  textArea: { 
    height: 120 
  },
  previewImage: { 
    width: '100%', 
    height: 200, 
    borderRadius: 12, 
    marginBottom: 20 
  },
  footer: { 
    position: 'absolute', 
    bottom: 0, 
    left: 0, 
    right: 0, 
    padding: 20, 
    backgroundColor: 'rgba(255,255,255,0.8)' 
  },
  saveButton: { 
    backgroundColor: Colors.primary, 
    padding: 16, 
    borderRadius: 50, 
    alignItems: 'center',
    elevation: 5 
  },
  saveButtonText: { 
    color: 'white', 
    fontSize: 18, 
    fontWeight: 'bold' 
  },
});