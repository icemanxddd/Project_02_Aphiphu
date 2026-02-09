import { View, FlatList, Text, StyleSheet, TouchableOpacity, Alert, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from 'expo-router'; 
import { useEffect } from 'react';
import { useDiaries } from '@/hooks/useDiaries';
import { Colors } from '@/constants/Colors';
import { Ionicons } from '@expo/vector-icons'; 

export default function ManageScreen() {
  const { diaries, deleteDiary, loadDiaries } = useDiaries();
  const navigation = useNavigation();

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      loadDiaries(); 
    });
    return unsubscribe;
  }, [navigation]);

  const confirmDelete = (id: number) => {
    Alert.alert('Confirm Delete', 'Are you sure you want to delete this memory?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => deleteDiary(id) },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>🗑️ Manage Diaries</Text>

      <FlatList
        data={diaries}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.manageCard}>
            {/* แสดงรูปภาพ Thumbnail ถ้ามีข้อมูล */}
            {item.imageUrl ? (
              <Image source={{ uri: item.imageUrl }} style={styles.thumbnail} />
            ) : (
              <View style={[styles.thumbnail, { backgroundColor: '#F0F0F0', justifyContent: 'center', alignItems: 'center' }]}>
                <Text style={{ fontSize: 20 }}>{item.mood}</Text>
              </View>
            )}

            <View style={styles.info}>
              <Text style={styles.title}>{item.mood} {item.title}</Text>
              <Text style={styles.date}>{item.date}</Text>
            </View>

            <TouchableOpacity style={styles.deleteBtn} onPress={() => confirmDelete(item.id)}>
              <Ionicons name="trash-outline" size={24} color={Colors.danger} />
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>No diaries yet... Start writing! ✍️</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background, paddingHorizontal: 20 },
  header: { fontSize: 28, fontWeight: 'bold', color: Colors.primary, marginVertical: 20 },
  manageCard: {
    backgroundColor: Colors.card,
    borderRadius: 15,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  thumbnail: { width: 50, height: 50, borderRadius: 8, marginRight: 12 },
  info: { flex: 1 },
  title: { fontSize: 16, fontWeight: 'bold', color: Colors.text },
  date: { fontSize: 13, color: Colors.date, marginTop: 4 },
  deleteBtn: { padding: 8 },
  emptyBox: { marginTop: 50, alignItems: 'center' },
  emptyText: { color: Colors.date, fontSize: 16 },
});