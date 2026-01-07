import { StyleSheet, Text, View } from 'react-native'

export default function contact() {
  return (
    <View>
      <Text style={styles.aa}>contact</Text>
    </View>
  )
}

const styles = StyleSheet.create({
    aa : {
        display: "flex",
        color: "#8f1795ff",
        fontWeight : "bold",
        textAlign: "center",
        fontSize: 30,
        marginTop: 50,
      },
})