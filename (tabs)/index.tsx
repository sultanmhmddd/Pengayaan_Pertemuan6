import React, { useState } from 'react';
import { FlatList, View, ActivityIndicator, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { useNews } from '../../hooks/useNews';
import { useBookmarks } from '../../hooks/useBookmarks';
import { NewsCard } from '../../components/NewsCard';

const CATEGORIES = [
  { label: 'Umum', value: 'general' },
  { label: 'Tekno', value: 'technology' },
  { label: 'Olahraga', value: 'sports' },
  { label: 'Bisnis', value: 'business' },
  { label: 'Kesehatan', value: 'health' },
];

export default function HomeScreen() {
  const [category, setCategory] = useState('general');
  const { data, isLoading, refetch, fetchNextPage, hasNextPage } = useNews(category as any);
  const { bookmarks, toggleBookmark } = useBookmarks();

  const articles = data?.pages.flatMap((p: any) => p.articles) ?? [];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f5f5f5' }}>
      <View style={styles.filterContainer}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={CATEGORIES}
          renderItem={({ item }) => (
            <TouchableOpacity 
              onPress={() => setCategory(item.value)}
              style={[styles.btn, category === item.value && styles.activeBtn]}
            >
              <Text style={{ color: category === item.value ? 'white' : 'black' }}>{item.label}</Text>
            </TouchableOpacity>
          )}
        />
      </View>

      <FlatList
        data={articles}
        keyExtractor={(item, index) => item.url + index}
        renderItem={({ item }) => (
          <NewsCard 
            article={item} 
            isBookmarked={bookmarks.some((b: any) => b.url === item.url)}
            onBookmark={() => toggleBookmark(item)}
          />
        )}
        onRefresh={refetch}
        refreshing={isLoading}
        onEndReached={() => { if (hasNextPage) fetchNextPage(); }}
        onEndReachedThreshold={0.5}
        ListEmptyComponent={
          !isLoading ? <Text style={{ textAlign: 'center', marginTop: 20 }}>Tidak ada berita ditemukan.</Text> : null
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  filterContainer: { paddingVertical: 10, backgroundColor: 'white' },
  btn: { paddingHorizontal: 20, paddingVertical: 8, marginHorizontal: 5, borderRadius: 20, backgroundColor: '#eee' },
  activeBtn: { backgroundColor: '#007AFF' }
});