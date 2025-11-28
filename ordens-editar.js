// app/ordens-editar.js
import { ordensStore } from "@/utils/ordensStore";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity } from "react-native";

export default function EditarOS() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const os = ordensStore.buscar(Number(id));

  const [cliente, setCliente] = useState(os?.cliente);
  const [profissional, setProfissional] = useState(os?.profissional);
  const [servico, setServico] = useState(os?.servico);
  const [data, setData] = useState(os?.data);
  const [hora, setHora] = useState(os?.hora);
  const [valor, setValor] = useState(os?.valor);
  const [status, setStatus] = useState(os?.status);

  function salvar() {
    ordensStore.editar(Number(id), {
      cliente,
      profissional,
      servico,
      data,
      hora,
      valor,
      status,
    });
    router.back();
  }

  function excluir() {
    ordensStore.remover(Number(id));
    router.back();
  }

  return (
    <LinearGradient colors={["#000", "#3b0a2a", "#ff0048"]} style={styles.container}>
      <Text style={styles.titulo}>Editar OS #{id}</Text>

      <TextInput value={cliente} onChangeText={setCliente} style={styles.input} />
      <TextInput value={profissional} onChangeText={setProfissional} style={styles.input} />
      <TextInput value={servico} onChangeText={setServico} style={styles.input} />
      <TextInput value={data} onChangeText={setData} style={styles.input} />
      <TextInput value={hora} onChangeText={setHora} style={styles.input} />
      <TextInput value={valor} onChangeText={setValor} style={styles.input} />
      <TextInput value={status} onChangeText={setStatus} style={styles.input} />

      <TouchableOpacity style={styles.btn} onPress={salvar}>
        <Text style={styles.btnTxt}>Salvar</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={excluir}>
        <Text style={styles.excluir}>Excluir</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 25 },
  titulo: { color: "#fff", fontSize: 26, marginBottom: 20, textAlign: "center" },
  input: {
    backgroundColor: "#fff",
    marginBottom: 15,
    padding: 15,
    borderRadius: 10,
  },
  btn: {
    backgroundColor: "#ffcc00",
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
  },
  btnTxt: { textAlign: "center", fontSize: 18 },
  excluir: { color: "#ff4444", textAlign: "center", marginTop: 25, fontSize: 18 },
});
