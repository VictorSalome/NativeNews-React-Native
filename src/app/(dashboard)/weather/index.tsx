import React, { useState } from "react";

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

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);

    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  if (locationLoading) {
    return <LoadingIndicator />;
  }

  const renderWeeklyForecast = () => {
    if (!weather) return null;

    return (
      <View className="mt-6 px-4">
        <Text className="text-xl font-bold text-text-base dark:text-text-base-dark mb-4">
          Previsão para 5 Dias
        </Text>
        <View className="bg-surface dark:bg-surface-dark rounded-2xl border border-border dark:border-border-dark overflow-hidden">
          {weather?.proximosDias.map((item, index) => (
            <View
              key={item.descricao}
              className={`flex-row items-center justify-between p-4 ${
                index !== weather.proximosDias.length - 1
                  ? "border-b border-border dark:border-border-dark"
                  : ""
              }`}
            >
              <View className="flex-1">
                <Text className="text-base font-medium text-text-base dark:text-text-base-dark">
                  {item.data}
                </Text>
              </View>

              <View className="flex-row items-center flex-1 justify-center">
                {getWeatherIcon(item.descricao, 28)}
              </View>

              <View className="flex-1 flex-row justify-end items-center">
                <Text className="text-base font-bold text-text-base dark:text-text-base-dark mr-2">
                  {item.temp_max}°
                </Text>
                <Text className="text-base text-text-muted dark:text-text-muted-dark">
                  {item.temp_min}°
                </Text>
              </View>
            </View>
          ))}
        </View>
      </View>
    );
  };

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

        {/* Previsão Horária */}
        <HourlyForecast weather={weather} />

        {/* Previsão Semanal */}
        {renderWeeklyForecast()}
      </ScrollView>
    </SafeAreaView>
  );
}
