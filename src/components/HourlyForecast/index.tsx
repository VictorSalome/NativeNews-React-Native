import { getWeatherIcon } from "@/app/(dashboard)/weather";
import { IWeatherData } from "@/hooks/api/weather/useWeatherFiveDaysNext/request/types";
import { ScrollView, Text, View } from "react-native";

interface IHourlyForecastProps {
  weather: IWeatherData | undefined;
}

export const HourlyForecast = ({ weather }: IHourlyForecastProps) => {
  if (!weather) {
    return null;
  }
  const { porHora } = weather || {};

  const formatHour = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <View className="mt-6">
      <Text className="text-xl font-bold text-text-base dark:text-text-base-dark px-4 mb-4">
        Previsão por Hora
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16 }}
      >
        <View className="flex-row gap-3 my-2">
          {porHora.map((item) => {
            const { data, descricao, temperatura } = item;
            return (
              <View
                key={temperatura + data}
                className="bg-surface dark:bg-surface-dark rounded-2xl p-4 items-center border border-border dark:border-border-dark"
                style={{
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.1,
                  shadowRadius: 4,
                  elevation: 3,
                  minWidth: 90,
                }}
              >
                <Text className="text-sm font-medium text-text-base dark:text-text-base-dark mb-2">
                  Hoje
                </Text>

                <View className="mb-2">{getWeatherIcon(descricao, 32)}</View>

                <Text className="text-lg font-bold text-text-base dark:text-text-base-dark">
                  {temperatura}°
                </Text>
                <Text className="text-xs text-text-muted dark:text-text-muted-dark">
                  {formatHour(data)}
                </Text>
                <Text className="text-xs text-text-muted dark:text-text-muted-dark">
                  {descricao}
                </Text>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
};
