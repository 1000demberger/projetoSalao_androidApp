// app/profissionais-novo.js
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { profissionaisStore } from "../utils/profissionaisStore";

export default function ProfissionaisNovo() {
  const router = useRouter();

  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [cpf, setCpf] = useState("");
  const [nascimento, setNascimento] = useState("");
  const [email, setEmail] = useState("");
  const [porcentagemPagamento, setPorcentagemPagamento] = useState("");
  const [telefoneEmergencia, setTelefoneEmergencia] = useState("");

  function salvar() {
    if (!nome.trim()) return;

    profissionaisStore.adicionar({
      nome,
      telefone,
      cpf,
      nascimento,
      email,
      porcentagemPagamento: Number(porcentagemPagamento),
      telefoneEmergencia,
    });

    router.back();
  }

  return (
    <LinearGradient colors={["#000", "#111", "#8A1F7A", "#D90000"]} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container}>
        
        {/* TÍTULO */}
        <Text style={styles.titulo}>Novo Profissional</Text>

        {/* INPUTS */}
        <TextInput style={styles.input} placeholder="Nome" value={nome} onChangeText={setNome} />
        <TextInput style={styles.input} placeholder="Telefone" value={telefone} onChangeText={setTelefone} />
        <TextInput style={styles.input} placeholder="CPF" value={cpf} onChangeText={setCpf} />
        <TextInput style={styles.input} placeholder="Data de nascimento" value={nascimento} onChangeText={setNascimento} />
        <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} />
        <TextInput
          style={styles.input}
          placeholder="% Comissão"
          keyboardType="numeric"
          value={porcentagemPagamento}
          onChangeText={setPorcentagemPagamento}
        />
        <TextInput
          style={styles.input}
          placeholder="Telefone de emergência"
          value={telefoneEmergencia}
          onChangeText={setTelefoneEmergencia}
        />

        {/* BOTÕES */}
        <View style={styles.buttonsRow}>
          <TouchableOpacity style={styles.btnVoltar} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
            <Text style={styles.btnVoltarText}>Cancelar</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.btnSalvar} onPress={salvar}>
            <Ionicons name="checkmark-circle" size={26} color="#fff" />
            <Text style={styles.btnSalvarText}>Salvar</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  
  titulo: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 30,
  },

  input: {
    backgroundColor: "rgba(255,255,255,0.9)",
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
  },

  buttonsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },

  btnVoltar: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
  },

  btnVoltarText: {
    color: "#fff",
    marginLeft: 5,
    fontSize: 16,
  },

  btnSalvar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#28a745",
    padding: 15,
    borderRadius: 10,
  },

  btnSalvarText: {
    color: "#fff",
    marginLeft: 5,
    fontSize: 16,
  },
});
