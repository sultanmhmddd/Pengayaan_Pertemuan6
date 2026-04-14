import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { useState, useEffect } from 'react';
import { newsService, Category, NewsResponse, Article } from '../services/newsServices';

export const useNews = (category: Category) => {
  return useInfiniteQuery<NewsResponse>({
    queryKey: ['news', category],
    queryFn: ({ pageParam = 1 }) => 
      newsService.getTopHeadlines(category, pageParam as number),
    getNextPageParam: (lastPage, allPages) => {
      const totalFetched = allPages.reduce((sum, p) => sum + p.articles.length, 0);
      if (totalFetched >= lastPage.totalResults) return undefined;
      return allPages.length + 1;
    },
    initialPageParam: 1,
  });
};

export const useNewsSearch = (query: string) => {
  const [debouncedQuery, setDebouncedQuery] = useState('');
  
  // Implementasi Debounce 500ms (Tugas 8.1 No. 2)
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), 500);
    return () => clearTimeout(timer);
  }, [query]);

  return useQuery<Article[]>({
    queryKey: ['search', debouncedQuery],
    queryFn: () => newsService.searchArticles(debouncedQuery),
    enabled: debouncedQuery.length >= 3,
  });
};