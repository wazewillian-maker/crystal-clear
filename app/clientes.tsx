import { router } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Clientes() {
  const [clientes] = useState([
    {
      nome: "João Silva",
      telefone: "(47) 99999-9999",
    },
  ]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>👥 Clientes</Text>

      <Pressable
        style={styles.button}
        onPress={() => router.push("/novo")}
      >
        <Text style={styles.buttonText}>➕ Novo Cliente</Text>
      </Pressable>

      {clientes.map((cliente, index) => (
        <View key={index} style={styles.card}>
          <Text style={styles.nome}>
            👤 {cliente.nome}
          </Text>

          <Text style={styles.telefone}>
            📞 {cliente.telefone}
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B3C5D",
    padding: 20,
    alignItems: "center",
  },

  title: {
    fontSize: 32,
    color: "#fff",
    fontWeight: "bold",
    marginTop: 60,
    marginBottom: 30,
  },

  button: {
    width: "100%",
    backgroundColor: "#2E86DE",
    padding: 18,
    borderRadius: 12,
    marginBottom: 20,
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 20,
    fontWeight: "bold",
  },

  card: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 18,
    marginBottom: 15,
  },

  nome: {
    fontSize: 20,
    fontWeight: "bold",
  },

  telefone: {
    color: "#555",
    marginTop: 5,
    fontSize: 16,
  },
});