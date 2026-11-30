import { useLocalSearchParams, useRouter } from "expo-router";
import { Pressable, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function DetailScreen() {
  const router = useRouter();
  const { clicks } = useLocalSearchParams();

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.text}>Details</Text>
      {/* <Button title="Gå tillbaka" onPress={() => router.back()} /> */}

      <Text style={styles.text}>Count: {clicks}</Text>
      <Pressable onPress={() => router.back()} style={() => [styles.pressable]}>
        <Text style={styles.button_text}>Gå tillbaka</Text>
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
    margin: 12,
  },
  button: {
    fontSize: 20,
    backgroundColor: "green",
  },
  button_text: {
    fontSize: 20,
    fontFamily: "Verdana",
  },
  pressable: {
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
