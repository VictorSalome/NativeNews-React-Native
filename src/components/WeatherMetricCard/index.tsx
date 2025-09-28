import { Ionicons } from "@expo/vector-icons";
import { Text, View } from "react-native";

import { MetricCardInfosProps, WeatherMetricInfos } from "../WeatherInfoCard";

interface IWeatherMetricCardProps {
  MetricCardInfos: MetricCardInfosProps[];
  weatherMetricInfos: WeatherMetricInfos;
}

export const WeatherMetricCard = ({
  MetricCardInfos,
  weatherMetricInfos,
}: IWeatherMetricCardProps) => {
  console.log("weatherMetricInfos", weatherMetricInfos);

  return (
    <>
      {MetricCardInfos.map(({ key, iconName, label, undMetric }) => (
        <View key={label} className="w-[48%] bg-white/20 rounded-lg p-3 mb-3">
          <View className="flex-row items-center mb-1">
            <Ionicons name={iconName} size={16} color="#374151" />
            <Text className="text-xs text-black/60 ml-1 font-medium">
              {label}
            </Text>
          </View>
          <Text className="text-sm font-bold text-black/90">
            {weatherMetricInfos[key]} {undMetric}
          </Text>
        </View>
      ))}
    </>
  );
};
