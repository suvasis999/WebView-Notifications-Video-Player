import * as Notifications from "expo-notifications";
import { useEffect } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function NotificationsPage() {
  useEffect(() => {
    Notifications.requestPermissionsAsync();
  }, []);

  const sendNotification = () => {
    Notifications.scheduleNotificationAsync({
      content: { title: "Hi User", body: "You see a Local Notification" },
      trigger: null,
    });
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.button} onPress={sendNotification}>
        <Text style={styles.buttonText}>Send Notification</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  button: {
    height: 60,             
    backgroundColor: "#1d5d66",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 6,  
    paddingHorizontal:10      
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    textAlign: "center",
  },
});
