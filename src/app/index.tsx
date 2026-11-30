import { useRouter } from "expo-router";
import { useState } from "react";
import { Button, Pressable, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Info() {
  const [count, setCount] = useState(0);
  const [pressCount, setPressCount] = useState(0);
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.text}>Count: {count}</Text>
      <Button title="Öka" color={"green"} onPress={() => setCount(count + 1)} />
      {/* <Button title="Gå vidare" onPress={() => router.push("/details")} />  */}

      <Text style={styles.text}>Count: {pressCount}</Text>
      <Pressable
        onPress={() => setPressCount(pressCount + 1)}
        style={() => [styles.count]}
      >
        <Text style={styles.button_text}>Öka</Text>
      </Pressable>

      <Pressable
        onPress={() =>
          router.push({
            pathname: "/details",
            params: { clicks: pressCount },
          })
        }
        style={() => [styles.navigation]}
      >
        <Text style={styles.button_text}>Gå vidare</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 24,
    fontFamily: "Verdana",
    fontWeight: "bold",
  },
  button_text: {
    fontSize: 20,
    fontFamily: "Verdana",
  },
  button: {
    fontSize: 20,
    backgroundColor: "green",
  },
  count: {
    backgroundColor: "#55ae76ff", // Primary color
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    elevation: 3, // Shadow for Android
    shadowColor: "#000", // Shadow for iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    margin: 12,
  },
  navigation: {
    backgroundColor: "#d8709aff", // Primary color
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    elevation: 3, // Shadow for Android
    shadowColor: "#000", // Shadow for iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    margin: 12,
  },
});
