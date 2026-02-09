export interface DiaryEntry {
  id: number;
  date: string;
  title: string;
  content: string;
  imageUrl?: string;
  mood: string;  // <--- เพิ่มบรรทัดนี้ (เก็บตัวอักษร Emoji)
}