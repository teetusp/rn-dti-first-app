import { StyleSheet, Text, View } from 'react-native'

export default function about() {
  return (
    <View>
      <Text style={styles.bb}>about</Text>
    </View>
  )
}

const styles = StyleSheet.create({
    bb : {
        display: "flex",
        color: "#17e900d2",
        fontWeight : "bold",
        textAlign: "center",
        fontSize: 30,
        marginTop: 50,
      },
})