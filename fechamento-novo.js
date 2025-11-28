// app/fechamento-novo.js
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

export default function FechamentoNovo() {
  const router = useRouter();

  const [data, setData] = useState("");
  const [totalServicos, setTotalServicos] = useState("");
  const [totalDespesas, setTotalDespesas] = useState("");
  const [saldoFinal, setSaldoFinal] = useState("");

  function salvar() {
    alert("Fechamento registrado com sucesso!");
    router.back();
  }

  return (
    <LinearGradient colors={["#000", "#3b0a0a"]} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>

        {/* TÍTULO */}
        <Text style={styles.titulo}>Novo Fechamento</Text>

        {/* CAMPOS */}
        <Text style={styles.label}>Data</Text>
        <TextInput
          placeholder="DD/MM/AAAA"
          placeholderTextColor="#999"
          value={data}
          onChangeText={setData}
          style={styles.input}
        />

        <Text style={styles.label}>Total de Serviços (R$)</Text>
        <TextInput
          placeholder="0,00"
          placeholderTextColor="#999"
          keyboardType="numeric"
          value={totalServicos}
          onChangeText={setTotalServicos}
          style={styles.input}
        />

        <Text style={styles.label}>Total de Despesas (R$)</Text>
        <TextInput
          placeholder="0,00"
          placeholderTextColor="#999"
          keyboardType="numeric"
          value={totalDespesas}
          onChangeText={setTotalDespesas}
          style={styles.input}
        />

        <Text style={styles.label}>Saldo Final (R$)</Text>
        <TextInput
          placeholder="0,00"
          placeholderTextColor="#999"
          keyboardType="numeric"
          value={saldoFinal}
          onChangeText={setSaldoFinal}
          style={styles.input}
        />

        {/* BOTÕES */}
        <View style={styles.btnArea}>
          <TouchableOpacity style={styles.btnCancelar} onPress={() => router.back()}>
            <Text style={styles.btnTxt}>Cancelar</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.btnSalvar} onPress={salvar}>
            <Text style={styles.btnTxtSalvar}>Salvar</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { padding: 20, paddingBottom: 60 },
  titulo: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 30,
  },

  label: {
    color: "#ffcccc",
    fontSize: 16,
    marginBottom: 5,
    marginTop: 15,
  },

  input: {
    backgroundColor: "rgba(255,255,255,0.15)",
    borderColor: "#ffb3b3",
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    color: "#fff",
  },

  btnArea: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 40,
  },

  btnCancelar: {
    flex: 1,
    marginRight: 10,
    padding: 15,
    backgroundColor: "#660000",
    borderRadius: 10,
  },

  btnSalvar: {
    flex: 1,
    marginLeft: 10,
    padding: 15,
    backgroundColor: "#ffcc00",
    borderRadius: 10,
  },

  btnTxt: { color: "#fff", textAlign: "center", fontSize: 16 },
  btnTxtSalvar: { color: "#000", textAlign: "center", fontSize: 16, fontWeight: "bold" },
});
