import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState, useCallback } from 'react';
import { useFocusEffect } from 'expo-router';

export const useBookmarks = () => {
  const [bookmarks, setBookmarks] = useState<any[]>([]);

  const loadBookmarks = async () => {
    try {
      const saved = await AsyncStorage.getItem('NEWS_APP_STORAGE_FINAL');
      setBookmarks(saved ? JSON.parse(saved) : []);
    } catch (e) {
      console.error("Gagal memuat bookmark", e);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadBookmarks();
    }, [])
  );

  const toggleBookmark = async (article: any) => {
    try {
      if (!article || !article.url) return; // Validasi data

      const saved = await AsyncStorage.getItem('NEWS_APP_STORAGE_FINAL');
      let current = saved ? JSON.parse(saved) : [];
      
      const isExist = current.some((b: any) => b.url === article.url);
      let updated;

      if (isExist) {
        updated = current.filter((b: any) => b.url !== article.url);
      } else {
        updated = [...current, article];
      }

      await AsyncStorage.setItem('NEWS_APP_STORAGE_FINAL', JSON.stringify(updated));
      setBookmarks(updated); // Update state agar icon langsung berubah
    } catch (e) {
      console.error("Gagal update bookmark", e);
    }
  };

  return { bookmarks, toggleBookmark };
};