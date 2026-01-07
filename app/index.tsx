import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function index() {
  return (
    <View>
      <Text style={styles.xx}>Welcome to SAU</Text>
      <Text style={styles.yy}>Hello ^_^ </Text>
      <Link href="/about" style={styles.zz}>ไปหน้า About</Link>
      <Link href="/contact" style={styles.zz}>ไปหน้า Contact</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  xx: {
    display: "flex",
    color: "red",
    fontWeight : "bold",
    textAlign: "center",
    fontSize: 30,
    marginTop: 50,
  },
  yy: {
   color: "#0c5cccff",
   fontWeight : "bold",
   textAlign: "center",
   fontSize: 15,
   marginTop: 5,
  },
  zz: {
    backgroundColor : "#1065a1ff",
    textAlign: "center",
    padding: 5,
    margin: 10,
    color: "white",
    borderRadius: 10,
  }
});
