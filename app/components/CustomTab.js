import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function CustomTab({ routes, index, setIndex }) {
  const insets = useSafeAreaInsets(); 

  return (
    <View style={[styles.tabContainer, { bottom: insets.bottom }]}>
      {routes.map((route, i) => (
        <TouchableOpacity
          key={route.key}
          style={styles.tabButton}
          onPress={() => setIndex(i)}
        >
          <Text style={[styles.tabText, index === i && styles.activeTab]}>
            {route.title}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  tabContainer: {
    position: "absolute",
    
    left: 0,
    right: 0,
    height: 60, 
    flexDirection: "row",
    backgroundColor: "#1d5d66",
    justifyContent: "space-around",
    alignItems: "center",
  },
  tabButton: { flex: 1, justifyContent: "center", alignItems: "center" },
  tabText: { color: "#ddd", fontSize: 16 },
  activeTab: { color: "#fff", fontWeight: "bold" },
});
