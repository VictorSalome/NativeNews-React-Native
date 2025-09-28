export const dayWeek = (data: string) => {
  if (!data) return "";

  const daysWeek = [
    "Domingo",
    "Segunda-feira",
    "Terça-feira",
    "Quarta-feira",
    "Quinta-feira",
    "Sexta-feira",
    "Sábado",
  ];

  return daysWeek[new Date(data).getDay()];
};
