import { router } from "expo-router";
import { useState } from "react";
import {
    Alert,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { salvarCliente } from "./database/database";

export default function NovoCliente() {
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [endereco, setEndereco] = useState("");
  const [tipo, setTipo] = useState("");
  const [volume, setVolume] = useState("");

  async function salvar() {
    if (!nome || !telefone || !endereco || !tipo || !volume) {
      Alert.alert("Atenção", "Preencha todos os campos.");
      return;
    }

    try {
      await salvarCliente(
        nome,
        telefone,
        endereco,
        tipo,
        volume
      );

      Alert.alert("Sucesso", "Cliente salvo com sucesso!");

      router.back();
    } catch (error) {
      console.log(error);
      Alert.alert("Erro", "Não foi possível salvar o cliente.");
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>➕ Novo Cliente</Text>

      <TextInput
        style={styles.input}
        placeholder="Nome do cliente"
        placeholderTextColor="#999"
        value={nome}
        onChangeText={setNome}
      />

      <TextInput
        style={styles.input}
        placeholder="Telefone"
        placeholderTextColor="#999"
        value={telefone}
        onChangeText={setTelefone}
      />

      <TextInput
        style={styles.input}
        placeholder="Endereço"
        placeholderTextColor="#999"
        value={endereco}
        onChangeText={setEndereco}
      />

      <TextInput
        style={styles.input}
        placeholder="Tipo da piscina"
        placeholderTextColor="#999"
        value={tipo}
        onChangeText={setTipo}
      />

      <TextInput
        style={styles.input}
        placeholder="Volume em litros"
        placeholderTextColor="#999"
        value={volume}
        onChangeText={setVolume}
      />

      <Pressable style={styles.button} onPress={salvar}>
        <Text style={styles.buttonText}>💾 Salvar Cliente</Text>
      </Pressable>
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
    fontSize: 34,
    fontWeight: "bold",
    color: "#fff",
    marginTop: 40,
    marginBottom: 30,
  },

  input: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    fontSize: 18,
    marginBottom: 15,
  },

  button: {
    width: "100%",
    backgroundColor: "#2E86DE",
    padding: 18,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },

  buttonText: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
  },
});