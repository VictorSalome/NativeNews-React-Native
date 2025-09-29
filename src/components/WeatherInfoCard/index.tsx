import { getWeatherIcon } from "@/app/(dashboard)/weather";
import { IWeatherData } from "@/hooks/api/weather/useWeatherFiveDaysNext/request/types";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Text, View } from "react-native";

import { WeatherMetricCard } from "../WeatherMetricCard";

interface IWeatherInfoCardProps {
  weather: IWeatherData | undefined;
}

export interface IWeatherMetricInfos {
  temp: number;
  umidade: number;
  vento: number;
  tempMin: number;
  rajadas: number;
  pressao?: number;
  nebulosidade?: number;
  chuva?: number;
  neve?: number;
}

export interface IMetricCardInfosProps {
  key: keyof IWeatherMetricInfos;
  iconName: keyof typeof Ionicons.glyphMap;
  label: string;
  undMetric: string;
}

const MetricCardInfos: IMetricCardInfosProps[] = [
  {
    key: "temp",
    iconName: "thermometer-outline",
    label: "Sensação",
    undMetric: "°C",
  },
  {
    key: "umidade",
    iconName: "water-outline",
    label: "Umidade",
    undMetric: "%",
  },
  {
    key: "vento",
    iconName: "speedometer-outline",
    label: "Vento",
    undMetric: "km/h",
  },
  {
    key: "tempMin",
    iconName: "speedometer-outline",
    label: "Temperatura Mínima",
    undMetric: "°C",
  },
  {
    key: "rajadas",
    iconName: "leaf-outline",
    label: "Rajadas de Vento",
    undMetric: "km/h",
  },
  {
    key: "pressao",
    iconName: "stats-chart-outline",
    label: "Pressão Atmosférica",
    undMetric: "hPa",
  },
];

export const WeatherInfoCard = ({ weather }: IWeatherInfoCardProps) => {
  const weatherMetricInfos: IWeatherMetricInfos = {
    temp: weather?.atual?.temperatura || 0,
    umidade: weather?.atual?.umidade || 0,
    vento: weather?.atual?.vento || 0,
    tempMin: weather?.atual?.temperaturaMinima || 0,
    rajadas: weather?.atual?.rajadas || 0,
    pressao: weather?.atual?.pressao || 0,
  };

  return (
    <LinearGradient
      colors={["#fafafa", "#a4adb1"]}
      className="mx-4 mt-4 rounded-2xl p-6"
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 8,
        borderRadius: 24,
      }}
    >
      <View className="flex-row items-center justify-center mb-4">
        <Ionicons name="location" size={20} color="#374151" />
        <Text className="text-lg font-bold text-black/90 ml-2">
          {weather?.cidade?.nome}
        </Text>
      </View>

      <View className="items-center mb-4">
        {getWeatherIcon(weather?.atual?.descricao || "", 64)}
        <Text className="text-6xl font-black text-center text-black/90 mt-2">
          {weather?.atual?.temperatura}°C
        </Text>
        <Text className="text-lg font-medium text-black/75 mt-1">
          {weather?.atual?.descricao}
        </Text>
      </View>

      <View className="flex-row flex-wrap justify-between">
        <WeatherMetricCard
          MetricCardInfos={MetricCardInfos}
          weatherMetricInfos={weatherMetricInfos}
        />
      </View>
    </LinearGradient>
  );
};
