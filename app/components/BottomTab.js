import { useState } from "react";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import NotificationsPage from "../notifications";
import VideoPage from "../video";
import WebViewPage from "../webview";
import CustomTab from "./CustomTab";
import Header from "./Header";
export default function BottomTab() {
  const [index, setIndex] = useState(0);
 const insets = useSafeAreaInsets(); 
  const routes = [
    { key: "webview", title: "WebView", icon: "web",headerTitle:"WebView Screen" },
    { key: "notifications", title: "Notifications", icon: "bell",headerTitle:"Notifications Screen" },
    { key: "video", title: "Video", icon: "video",headerTitle:"Video Screen" },
  ];

  const renderScene = () => {
    switch (routes[index].key) {
      case "webview":
        return <WebViewPage />;
      case "notifications":
        return <NotificationsPage />;
      case "video":
        return <VideoPage />;
      default:
        return null;
    }
  };

  return (
    <View style={{ flex: 1,paddingBottom: insets.bottom  }}>
      
     <Header title={routes[index].headerTitle}/>
      <View style={{ flex: 1 }}>{renderScene()}</View>
       <CustomTab routes={routes} index={index} setIndex={setIndex} />
      
    </View>
  );
}
