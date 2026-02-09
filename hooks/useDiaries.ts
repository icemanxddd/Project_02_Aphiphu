import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DiaryEntry } from '@/constants/Types';

export function useDiaries() {
  const [diaries, setDiaries] = useState<DiaryEntry[]>([]);

  const loadDiaries = async (): Promise<DiaryEntry[]> => {
    try {
      const storedData = await AsyncStorage.getItem('diaries_data');
      if (storedData) {
        const parsedData: DiaryEntry[] = JSON.parse(storedData);
        setDiaries(parsedData);
        return parsedData;
      }
      setDiaries([]);
      return [];
    } catch (e) {
      console.error('Load Error:', e);
      return [];
    }
  };

  useEffect(() => { loadDiaries(); }, []);

  const addDiary = async (newEntry: DiaryEntry) => {
    try {
      // ดึงข้อมูลล่าสุดจาก AsyncStorage มาก่อนเสมอเพื่อป้องกันรูปหาย
      const currentData = await loadDiaries();
      const updatedList = [newEntry, ...currentData];
      
      await AsyncStorage.setItem('diaries_data', JSON.stringify(updatedList));
      setDiaries(updatedList);
    } catch (e) {
      console.error('Add Error:', e);
    }
  };

  const deleteDiary = async (id: number) => {
    try {
      const currentData = await loadDiaries();
      const updatedList = currentData.filter((d) => d.id !== id);
      
      await AsyncStorage.setItem('diaries_data', JSON.stringify(updatedList));
      setDiaries(updatedList);
    } catch (e) {
      console.error('Delete Error:', e);
    }
  };

  return { diaries, addDiary, deleteDiary, loadDiaries };
}