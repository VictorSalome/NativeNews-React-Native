import * as Notifications from "expo-notifications";

// Configure notification handler
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

// Request permissions
export const requestPermissions = async () => {
  const { status } = await Notifications.requestPermissionsAsync();
  if (status !== "granted") {
    alert("Você precisa permitir notificações para receber alertas!");
    return false;
  }
  return true;
};

// Get push token
export const getPushToken = async () => {
  try {
    const token = await Notifications.getDevicePushTokenAsync();
    return token.data;
  } catch (error) {
    console.error("Erro ao obter token de push:", error);
    return null;
  }
};

// Schedule a notification (for testing)
export const scheduleNotification = async (title: string, body: string) => {
  await Notifications.scheduleNotificationAsync({
    content: {
      title,
      body,
    },
    trigger: null, // Immediate
  });
};

// Listen for notifications
export const addNotificationListener = (
  callback: (notification: Notifications.Notification) => void,
) => {
  const subscription = Notifications.addNotificationReceivedListener(callback);
  return subscription;
};

// Listen for notification responses
export const addNotificationResponseListener = (
  callback: (response: Notifications.NotificationResponse) => void,
) => {
  const subscription =
    Notifications.addNotificationResponseReceivedListener(callback);
  return subscription;
};
