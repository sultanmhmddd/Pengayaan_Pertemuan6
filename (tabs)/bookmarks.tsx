import React from 'react';
import { FlatList, SafeAreaView, Text, StyleSheet, useColorScheme } from 'react-native';
import { useBookmarks } from '../../hooks/useBookmarks';
import { NewsCard } from '../../components/NewsCard';

export default function BookmarkScreen() {
  const { bookmarks, toggleBookmark } = useBookmarks();
  const colorScheme = useColorScheme();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colorScheme === 'dark' ? '#000' : '#fff' }]}>
      <Text style={[styles.header, { color: colorScheme === 'dark' ? '#fff' : '#000' }]}>Berita Tersimpan</Text>
      <FlatList
        data={bookmarks}
        keyExtractor={(item) => item.url}
        renderItem={({ item }) => (
          <NewsCard 
            article={item} 
            isBookmarked={true} 
            onBookmark={() => toggleBookmark(item)} 
          />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>Belum ada berita yang disimpan secara manual.</Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { fontSize: 24, fontWeight: 'bold', padding: 15 },
  empty: { textAlign: 'center', marginTop: 50, color: '#888' }
});