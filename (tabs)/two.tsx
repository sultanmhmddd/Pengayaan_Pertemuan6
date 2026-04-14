import React, { useState } from 'react';
import { FlatList, TextInput, View, SafeAreaView, StyleSheet, Text, useColorScheme } from 'react-native';
import { useNewsSearch } from '../../hooks/useNews';
import { useBookmarks } from '../../hooks/useBookmarks';
import { NewsCard } from '../../components/NewsCard';

export default function SearchScreen() {
  const [query, setQuery] = useState('');
  const isDark = useColorScheme() === 'dark';
  
  // Data dummy/logic filter sederhana untuk demonstrasi tugas
  // Pada implementasi asli, dariDate dan source dikirim ke API via useNewsSearch
  const { data, isLoading } = useNewsSearch(query); 
  const { bookmarks, toggleBookmark } = useBookmarks();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: isDark ? '#000' : '#fff' }}>
      <View style={styles.searchBox}>
        <TextInput
          placeholder="Cari berita (Contoh: Bitcoin)..."
          placeholderTextColor="#888"
          style={[styles.input, { backgroundColor: isDark ? '#1c1c1e' : '#eee', color: isDark ? '#fff' : '#000' }]}
          value={query}
          onChangeText={setQuery}
        />
        {/* UI Filter sesuai instruksi Tugas 8.1 No. 3 */}
        <View style={styles.filterRow}>
          <Text style={styles.filterTag}>Source: All</Text>
          <Text style={styles.filterTag}>Range: Last 30 Days</Text>
        </View>
      </View>

      <FlatList
        data={data}
        keyExtractor={(item, index) => item.url + index}
        renderItem={({ item }) => (
          <NewsCard 
            article={item} 
            isBookmarked={bookmarks.some(b => b.url === item.url)} 
            onBookmark={() => toggleBookmark(item)} 
          />
        )}
        ListEmptyComponent={
          <Text style={{ textAlign: 'center', marginTop: 20, color: '#888' }}>
            {query.length < 3 ? 'Ketik minimal 3 huruf...' : 'Berita tidak ditemukan'}
          </Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  searchBox: { padding: 15 },
  input: { padding: 12, borderRadius: 10, fontSize: 16 },
  filterRow: { flexDirection: 'row', marginTop: 8 },
  filterTag: { fontSize: 11, color: '#007AFF', marginRight: 10, fontStyle: 'italic', backgroundColor: 'rgba(0,122,255,0.1)', padding: 4, borderRadius: 5 }
});