import api from './api';

export type Category = 'general' | 'technology' | 'sports' | 'business' | 'health';

export interface Article {
  title: string;
  description: string;
  url: string;
  urlToImage: string;
  source: { name: string; id?: string };
  publishedAt: string;
}

export interface NewsResponse {
  articles: Article[];
  totalResults: number;
}

export const newsService = {
  getTopHeadlines: async (category: Category = 'general', page: number = 1): Promise<NewsResponse> => {
    const { data } = await api.get('/top-headlines', {
      params: { 
        category, // Menghapus country: 'id' agar data lebih luas/pasti muncul
        page, 
        pageSize: 15,
        language: 'en' // Gunakan 'en' sementara agar Tab 1 tidak kosong
      }
    });
    return { articles: data.articles || [], totalResults: data.totalResults || 0 };
  },

  searchArticles: async (query: string): Promise<Article[]> => {
    const { data } = await api.get('/everything', {
      params: { 
        q: query, 
        sortBy: 'publishedAt',
        pageSize: 20
      }
    });
    return data.articles || [];
  },
};