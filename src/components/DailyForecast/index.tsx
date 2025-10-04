import { getWeatherIcon } from "@/app/(dashboard)/weather";
import { IWeatherData } from "@/hooks/api/weather/useWeatherFiveDaysNext/request/types";
import { dayWeek } from "@/utils/dayWeek";
import { Text, View } from "react-native";

interface IDailyForecastProps {
  weather: IWeatherData | undefined;
}

export const DailyForecast = ({ weather }: IDailyForecastProps) => {
  if (!weather) {
    return null;
  }
  const { proximosDias } = weather || {};
  return (
    <View className="mt-6 px-4">
      <Text className="text-xl font-bold text-text-base dark:text-text-base-dark mb-4">
        Previsão para 5 Dias
      </Text>
      <View className="bg-surface dark:bg-surface-dark rounded-2xl border border-border dark:border-border-dark overflow-hidden">
        {proximosDias.map((item) => {
          const { descricao, data, temp_max, temp_min } = item;
          return (
            <View
              key={descricao + data + temp_max + temp_min}
              className={`flex-row items-center justify-between p-4 ${
                item !== proximosDias[proximosDias.length - 1]
                  ? "border-b border-border dark:border-border-dark"
                  : ""
              }`}
            >
              <View className="flex-1">
                <Text className="text-base font-medium text-text-base dark:text-text-base-dark">
                  {dayWeek(data)}
                </Text>
              </View>

              <View className="flex-row items-center flex-1 justify-center">
                {getWeatherIcon(descricao, 28)}
              </View>

              <View className="flex-1 flex-row justify-end items-center">
                <Text className="text-base font-bold text-text-base dark:text-text-base-dark mr-2">
                  {temp_max}°
                </Text>
                <Text className="text-base text-text-muted dark:text-text-muted-dark">
                  {temp_min}°
                </Text>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
};
