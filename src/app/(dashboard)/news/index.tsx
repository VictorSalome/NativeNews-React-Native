import React, { useCallback, useMemo, useState } from "react";

import { CategoryFilter } from "@/components/CategoryFilter";
import { LoadingIndicator } from "@/components/LoadingIndicator";
import { NewsCard } from "@/components/NewsCard";
import { NewsEmpty } from "@/components/NewsEmpty";
import { NewsHeader } from "@/components/NewsHeader";
import { NewsSearchBar } from "@/components/NewsSearchBar";
import { useThemeContext } from "@/context/themeContext";
import type { IArticle } from "@/hooks/api/news/requests/types";
import { useNewsByCategory } from "@/hooks/api/news/useNewsByCategory";
import { useNewsBySearch } from "@/hooks/api/news/useNewsBySearch";
import { router } from "expo-router";
import { FlatList, RefreshControl, ScrollView, Text, View } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import { SafeAreaView } from "react-native-safe-area-context";

const categories = [
  { id: "geral", name: "Geral" },
  { id: "tecnologia", name: "Tecnologia" },
  { id: "esportes", name: "Esportes" },
  { id: "mundo", name: "Mundo" },
];

export default function News() {
  const { isDarkMode } = useThemeContext();
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [actualSearchTerm, setActualSearchTerm] = useState("");
  const [showSearchBar, setShowSearchBar] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("geral");

  const pan = Gesture.Pan()
    .onUpdate((event) => {
      const isHorizontalGesture =
        Math.abs(event.translationX) > Math.abs(event.translationY * 1.5);
      if (!isHorizontalGesture) {
        return;
      }
    })
    .onEnd((event) => {
      try {
        const isHorizontalGesture =
          Math.abs(event.translationX) > Math.abs(event.translationY * 1.5);
        const hasEnoughDistance = Math.abs(event.translationX) > 80;

        if (!isHorizontalGesture || !hasEnoughDistance) {
          return;
        }

        const currentIndex = categories.findIndex(
          (c) => c.id === selectedCategory,
        );

        if (currentIndex === -1) {
          return;
        }

        if (event.translationX > 80) {
          const newIndex = Math.max(0, currentIndex - 1);
          setSelectedCategory(categories[newIndex].id);
        } else if (event.translationX < -80) {
          const newIndex = Math.min(categories.length - 1, currentIndex + 1);
          setSelectedCategory(categories[newIndex].id);
        }
      } catch (error) {
        console.warn("Error in pan gesture:", error);
      }
    })
    .runOnJS(true)
    .minDistance(15)
    .failOffsetY([-40, 40])
    .activeOffsetX([-20, 20]);

  const selectorFilter = useMemo<Record<string, string>>(
    () => ({
      geral: "general",
      tecnologia: "technology",
      esportes: "sports",
      mundo: "world",
    }),
    [],
  );

  const categoryTags = useMemo(
    () => selectorFilter[selectedCategory],
    [selectedCategory, selectorFilter],
  );

  const {
    data: news,
    isLoading: newsLoading,
    error: newsError,
    refetch: fetchNews,
  } = useNewsByCategory(categoryTags);

  const {
    data: searchResults,
    isLoading: searchLoading,
    error: searchError,
  } = useNewsBySearch(actualSearchTerm);

  const handleSearch = () => {
    if (searchQuery.length >= 3) {
      setActualSearchTerm(searchQuery);
    }
  };

  const handleCategorySelect = (category: string) => {
    try {
      const categoryExists = categories.some((c) => c.id === category);
      if (categoryExists) {
        setSelectedCategory(category);
      }
    } catch (error) {
      console.warn("Error selecting category:", error);
    }
  };

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchNews();
    setRefreshing(false);
  }, [fetchNews]);

  const handleArticlePress = (article: IArticle) => {
    // TODO: Navigate to article detail page
    // router.push(`/article/${article.id}`);
  };

  const displayData =
    actualSearchTerm.length >= 3 ? searchResults?.articles : news?.articles;

  if (newsError) {
    return (
      <View className="flex-1 items-center justify-center">
        <Text className="text-red-500">Erro ao carregar notícias</Text>
      </View>
    );
  }

  if (searchError) {
    return (
      <View className="flex-1 items-center justify-center">
        <Text className="text-red-500">Erro ao buscar notícias</Text>
      </View>
    );
  }

  return (
    <GestureDetector gesture={pan}>
      <SafeAreaView className="flex-1 bg-background dark:bg-background-dark">
        <View className="bg-surface dark:bg-surface-dark px-4 py-4 border-b border-gray-200 dark:border-gray-800">
          <NewsHeader
            onPress={() => router.back()}
            isDarkMode={isDarkMode}
            showSearchBar={showSearchBar}
            setShowSearchBar={setShowSearchBar}
          />
        </View>

        {showSearchBar ? (
          <View className="bg-surface dark:bg-surface-dark px-4 pb-3">
            <NewsSearchBar
              isDarkMode={isDarkMode}
              searchQuery={searchQuery}
              showSearchBar={showSearchBar}
              setSearchQuery={setSearchQuery}
              setActualSearchTerm={setActualSearchTerm}
              onSearch={handleSearch}
            />
          </View>
        ) : null}

        <View className="bg-surface dark:bg-surface-dark px-4 py-3">
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingRight: 20 }}
            scrollEnabled={true}
          >
            <CategoryFilter
              categories={categories}
              onCategorySelect={handleCategorySelect}
              selectedCategory={selectedCategory}
            />
          </ScrollView>
        </View>

        {newsLoading || searchLoading ? (
          <LoadingIndicator color="#4FA6BB" size={"large"} />
        ) : (
          <FlatList
            data={displayData}
            renderItem={({ item }) => (
              <NewsCard
                article={item}
                isDarkMode={isDarkMode}
                handleArticlePress={(article: IArticle) =>
                  handleArticlePress(article)
                }
              />
            )}
            refreshing={refreshing}
            onRefresh={onRefresh}
            keyExtractor={(item) => item.url}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingTop: 16, paddingBottom: 100 }}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={onRefresh}
                colors={["#4FA6BB"]}
                tintColor={"#4FA6BB"}
              />
            }
            ListEmptyComponent={
              <NewsEmpty searchQuery={searchQuery} isDarkMode={isDarkMode} />
            }
            scrollEnabled={true}
          />
        )}
      </SafeAreaView>
    </GestureDetector>
  );
}
