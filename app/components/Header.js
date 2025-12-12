import { Appbar } from "react-native-paper";

export default function Header({ title }) {
  return (
    <Appbar.Header style={{ backgroundColor: "#1d5d66" }}>
      <Appbar.Content title={title} titleStyle={{ color: "#fff", fontWeight: "normal",textAlign:'center',
        textTransform:'uppercase',fontSize:15
       }} />
    </Appbar.Header>
  );
}
