import { StyleSheet, View } from "react-native";


import BottomTab from "./components/BottomTab";

export default function Home() {
  return (
    <View style={styles.container}>
      
      
      <View style={{ flex: 1 }}>
        <BottomTab/>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f2f2f2" },
});
