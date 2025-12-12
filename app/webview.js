import * as Notifications from "expo-notifications";
import { useState } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { WebView } from "react-native-webview";

export default function WebviewPage() {
  const [loading, setLoading] = useState(true);

  const onLoadComplete = async () => {
    setLoading(false);

    await Notifications.scheduleNotificationAsync({
      content: {
        title: "WebView Load Completed!",
        body: "Tap to open Video Screen",
        data: { target: "video" },
      },
      trigger: null,
    });
  };

  return (
    <View style={styles.container}>
      {loading && (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color="#1d5d66" />
        </View>
      )}
      <WebView
        source={{ uri: "https://flavrapogi.org/" }}
        style={{ flex: 1 }}
        onLoadStart={() => setLoading(true)}
        onLoadEnd={onLoadComplete}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  loader: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.2)", 
    zIndex: 1,
  },
});
