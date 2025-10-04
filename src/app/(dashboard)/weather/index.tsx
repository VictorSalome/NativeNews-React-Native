import React, { useState } from "react";

import { DailyForecast } from "@/components/DailyForecast";
import { HourlyForecast } from "@/components/HourlyForecast";
import { LoadingIndicator } from "@/components/LoadingIndicator";
import { WeatherInfoCard } from "@/components/WeatherInfoCard";
import { useWeatherCombined } from "@/hooks/api/weather/useWeatherCombined";
import useLocation from "@/hooks/useLocation";
import Ionicons from "@expo/vector-icons/Ionicons";
import { RefreshControl, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export function getWeatherIcon(
  condition: string,
  size: number = 24,
): React.ReactElement {
  const iconColor = "#F6C453";

  switch (condition.toLowerCase()) {
    case "sunny":
    case "ensolarado":
    case "sol":
      return <Ionicons name="sunny" size={size} color={iconColor} />;
    case "cloudy":
    case "nublado":
    case "nuvens":
      return <Ionicons name="cloudy" size={size} color="#9CA3AF" />;
    case "rain":
    case "chuva":
    case "chuvoso":
      return <Ionicons name="rainy" size={size} color="#60A5FA" />;
    case "partly-cloudy":
    case "parcialmente nublado":
      return <Ionicons name="partly-sunny" size={size} color={iconColor} />;
    case "night":
    case "noite":
      return <Ionicons name="moon" size={size} color="#A78BFA" />;
    default:
      return <Ionicons name="sunny" size={size} color={iconColor} />;
  }
}

export default function Weather() {
  const [refreshing, setRefreshing] = useState(false);
  const { location, locationLoading } = useLocation();

  const { latitude, longitude } = location || {};

  const {
    data: weather,
    isLoading,
    isError,
    refetch,
  } = useWeatherCombined(latitude!, longitude!);

  const onRefresh = React.useCallback(async () => {
    if (!latitude || !longitude) {
      setRefreshing(false);
      return;
    }

    setRefreshing(true);
    try {
      await refetch();
    } catch (error) {
      console.error("Erro ao recarregar:", error);
    } finally {
      setRefreshing(false);
    }
  }, [refetch, latitude, longitude]);

  if (locationLoading) {
    return <LoadingIndicator />;
  }

  if (isLoading) {
    return <LoadingIndicator />;
  }

  if (isError) {
    return (
      <View className="flex-1 items-center justify-center px-6">
        <Ionicons name="alert-circle" size={64} color="#EF4444" />
        <Text className="mt-4 text-lg font-semibold text-red-600">
          Não foi possível carregar o clima
        </Text>
        <Text className="mt-2 text-center text-sm text-gray-500">
          Verifique sua conexão com a internet ou tente novamente mais tarde.
        </Text>

        <Text
          onPress={onRefresh}
          accessibilityRole="button"
          className="mt-6 px-4 py-2 rounded-full text-white font-medium"
          style={{ backgroundColor: "#4FA6BB" }}
        >
          Tentar novamente
        </Text>
      </View>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-background dark:bg-background-dark">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={["#4FA6BB"]}
            tintColor={"#4FA6BB"}
          />
        }
      >
        <WeatherInfoCard weather={weather} />

        <HourlyForecast weather={weather} />

        <DailyForecast weather={weather} />
      </ScrollView>
    </SafeAreaView>
  );
}
