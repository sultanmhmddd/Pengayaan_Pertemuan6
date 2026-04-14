import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Share, useColorScheme } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as WebBrowser from 'expo-web-browser';

export function NewsCard({ article, onBookmark, isBookmarked }: any) {
  const isDark = useColorScheme() === 'dark';

  const handleShare = async () => {
    try {
      // Perbaikan: Memastikan judul dan URL ada sebelum share
      const result = await Share.share({
        title: article.title,
        message: `Baca Berita Ini: ${article.title}\n\nLink: ${article.url}`,
        url: article.url, // Untuk iOS
      });
    } catch (error: any) {
      alert("Gagal membagikan berita: " + error.message);
    }
  };

  return (
    <TouchableOpacity 
      style={[styles.card, { backgroundColor: isDark ? '#1c1c1e' : '#fff' }]} 
      onPress={() => WebBrowser.openBrowserAsync(article.url)}
    >
      <Image source={{ uri: article.urlToImage || 'https://via.placeholder.com/150' }} style={styles.image} />
      <View style={styles.content}>
        <Text style={[styles.title, { color: isDark ? '#fff' : '#000' }]} numberOfLines={2}>
          {article.title}
        </Text>
        <View style={styles.footer}>
          <Text style={styles.source}>{article.source?.name || 'Unknown Source'}</Text>
          <View style={styles.actions}>
            {/* Tombol Share */}
            <TouchableOpacity onPress={handleShare} style={{ marginRight: 20 }}>
              <Ionicons name="share-social-outline" size={24} color="#007AFF" />
            </TouchableOpacity>
            {/* Tombol Bookmark */}
            <TouchableOpacity onPress={onBookmark}>
              <Ionicons 
                name={isBookmarked ? "bookmark" : "bookmark-outline"} 
                size={24} 
                color={isBookmarked ? "#007AFF" : "#888"} 
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { margin: 10, borderRadius: 12, elevation: 3, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 5, shadowOffset: { width: 0, height: 2 } },
  image: { width: '100%', height: 180, borderTopLeftRadius: 12, borderTopRightRadius: 12 },
  content: { padding: 12 },
  title: { fontSize: 16, fontWeight: 'bold' },
  footer: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10, alignItems: 'center' },
  source: { fontSize: 12, color: '#007AFF', fontWeight: 'bold' },
  actions: { flexDirection: 'row' }
});