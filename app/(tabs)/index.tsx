
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏊 Crystal Clear</Text>

      <Text style={styles.subtitle}>
        Sistema de Gerenciamento de Piscinas
      </Text>

      <Pressable
  style={styles.button}
  onPress={() => router.push("/clientes")}
>
  <Text style={styles.buttonText}>👥 Clientes</Text>
</Pressable>

      <Pressable style={styles.button}>
        <Text style={styles.buttonText}>✅ Checklist</Text>
      </Pressable>

      <Pressable style={styles.button}>
        <Text style={styles.buttonText}>📅 Agenda</Text>
      </Pressable>

      <Pressable style={styles.button}>
        <Text style={styles.buttonText}>💰 Financeiro</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B3C5D",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  title: {
    fontSize: 34,
    color: "#fff",
    fontWeight: "bold",
    marginBottom: 15,
  },

  subtitle: {
    color: "#ddd",
    fontSize: 18,
    marginBottom: 40,
    textAlign: "center",
  },

  button: {
    backgroundColor: "#1E88E5",
    width: "100%",
    padding: 18,
    borderRadius: 15,
    marginBottom: 15,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
});