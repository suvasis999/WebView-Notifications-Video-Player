import { Video } from "expo-av";
import { useRef, useState } from "react";
import { Button, StyleSheet, View } from "react-native";

const streams = [
  { name: "Stream 1", uri: "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8" },
  { name: "Stream 2", uri: "https://live-hls-abr-cdn.livepush.io/live/bigbuckbunnyclip/index.m3u8https://stream-akamai.castr.com/5b9352dbda7b8c769937e459/live_2361c920455111ea85db6911fe397b9e/index.fmp4.m3u8" },
];

export default function VideoPage() {
  const videoRef = useRef(null);
  const [currentStream, setCurrentStream] = useState(0);
  const [isMuted, setIsMuted] = useState(false);

  const forwardPress = async () => {
    const status = await videoRef.current.getStatusAsync();
    if (status.isLoaded) {
      await videoRef.current.setPositionAsync(status.positionMillis + 5000); 
    }
  };

  const backPress = async () => {
    const status = await videoRef.current.getStatusAsync();
    if (status.isLoaded) {
      await videoRef.current.setPositionAsync(Math.max(status.positionMillis - 5000, 0));
    }
  };

  const toggleMute = async () => {
    setIsMuted(!isMuted);
    await videoRef.current.setIsMutedAsync(!isMuted);
  };

   const switchStream = async (index) => {
    console.log(index);
    try {
    setCurrentStream(index);
    await videoRef.current.stopAsync();
    await videoRef.current.loadAsync({ uri: streams[index].uri }, { shouldPlay: true });
  } catch (error) {
    console.log("Error", error);
   
  }
  };

  

  return (
    <View style={{ flex: 1 }}>
      
      <View style={styles.videoContainer}>
        <Video
          ref={videoRef}
          source={{ uri: streams[currentStream].uri }}
          useNativeControls
          resizeMode="contain"
          shouldPlay
          isLooping
          isMuted={isMuted}
          style={styles.video}
        />
      </View>

      
      <View style={styles.controls}>
        <Button title="<< 5s" onPress={backPress} />
        <Button title={isMuted ? "Unmute" : "Mute"} onPress={toggleMute} />
        <Button title="5s >>" onPress={forwardPress} />
      </View>

     
      <View style={styles.streams}>
        {streams.map((s, i) => (
          <Button
            key={i}
            title={s.name}
            onPress={() => switchStream(i)}
            color={i === currentStream ? "#1d5d66" : "#888"}
          />
        ))}
      </View>

      
    </View>
  );
}

const styles = StyleSheet.create({
  videoContainer: { flex: 1, backgroundColor: "#000" },
  video: { width: "100%", height: 400 },
  controls: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 10,position:'absolute',bottom:100,width:'100%'
  },
  streams: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingBottom: 20,position:'absolute',width:'100%',marginTop:40
  },
});
