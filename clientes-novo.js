// app/clientes-novo.js
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity
} from "react-native";

import { clientesStore } from "../utils/clientesStore";

export default function ClientesNovo() {
  const router = useRouter();

  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [cpf, setCpf] = useState("");
  const [email, setEmail] = useState("");
  const [nascimento, setNascimento] = useState("");

  function salvar() {
    if (!nome || !telefone || !cpf || !nascimento) {
      Alert.alert("Atenção", "Preencha os campos obrigatórios.");
      return;
    }

    clientesStore.adicionar({
      nome,
      telefone,
      cpf,
      email,
      nascimento,
    });

    Alert.alert("Sucesso", "Cliente cadastrado!", [
      { text: "OK", onPress: () => router.back() },
    ]);
  }

  return (
    <LinearGradient
      colors={["#000", "#ff007f", "#ff1a1a"]}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        <TouchableOpacity style={styles.btnBack} onPress={() => router.back()}>
          <Text style={styles.btnBackTxt}>Voltar</Text>
        </TouchableOpacity>

        <Text style={styles.titulo}>Novo Cliente</Text>

        <Text style={styles.label}>Nome *</Text>
        <TextInput
          placeholder="Digite o nome"
          style={styles.input}
          value={nome}
          onChangeText={setNome}
        />

        <Text style={styles.label}>Telefone *</Text>
        <TextInput
          placeholder="Ex: 11 99999-8888"
          style={styles.input}
          value={telefone}
          onChangeText={setTelefone}
        />

        <Text style={styles.label}>CPF *</Text>
        <TextInput
          placeholder="Ex: 123.456.789-00"
          style={styles.input}
          value={cpf}
          onChangeText={setCpf}
        />

        <Text style={styles.label}>Nascimento *</Text>
        <TextInput
          placeholder="Ex: 15/08/1990"
          style={styles.input}
          value={nascimento}
          onChangeText={setNascimento}
        />

        <Text style={styles.label}>Email</Text>
        <TextInput
          placeholder="email@exemplo.com"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
        />

        <TouchableOpacity style={styles.btnSalvar} onPress={salvar}>
          <Text style={styles.btnSalvarTxt}>Salvar</Text>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 60, paddingHorizontal: 20 },

  btnBack: {
    backgroundColor: "#ffd000",
    padding: 10,
    borderRadius: 10,
    width: 90,
  },
  btnBackTxt: { fontWeight: "bold", textAlign: "center" },

  titulo: {
    textAlign: "center",
    color: "#fff",
    fontSize: 32,
    fontWeight: "bold",
    marginVertical: 25,
    textShadowColor: "#ff99cc",
    textShadowRadius: 10,
  },

  label: {
    color: "#fff",
    marginBottom: 5,
    marginTop: 15,
    fontSize: 16,
    fontWeight: "bold",
  },

  input: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
  },

  btnSalvar: {
    backgroundColor: "#ffd000",
    padding: 15,
    borderRadius: 12,
    marginTop: 30,
  },
  btnSalvarTxt: { textAlign: "center", fontWeight: "bold", fontSize: 18 },
});
