import { useEffect, useState } from "react";

import {
  addNotificationListener,
  addNotificationResponseListener,
  getPushToken,
  requestPermissions,
} from "../services/notifications";

export const useNotifications = () => {
  const [pushToken, setPushToken] = useState<string | null>(null);
  const [permissionsGranted, setPermissionsGranted] = useState(false);

  useEffect(() => {
    const setupNotifications = async () => {
      const granted = await requestPermissions();
      setPermissionsGranted(granted);

      if (granted) {
        const token = await getPushToken();
        setPushToken(token);
      }
    };

    setupNotifications();

    // Listeners
    const notificationListener = addNotificationListener((notification) => {
      console.warn("Notificação recebida:", notification);
    });

    const responseListener = addNotificationResponseListener((response) => {
      console.warn("Resposta à notificação:", response);
    });

    return () => {
      notificationListener.remove();
      responseListener.remove();
    };
  }, []);

  return { pushToken, permissionsGranted };
};
