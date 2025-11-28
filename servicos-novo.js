import { Picker } from "@react-native-picker/picker";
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
import { servicosStore } from "../utils/servicosStore";

export default function ServicosNovo() {
  const router = useRouter();

  const categorias = ["cabelo", "manicure", "pedicure", "depilação", "sobrancelha"];
  const tipos = ["curto", "médio", "grande1", "grande2", "único"];
  const descricoes = [
    "corte", "escova", "tintura",
    "unha simples", "unha gel", "unha porcelana",
    "meia perna", "virilha", "perna inteira",
    "peito", "costas", "rosto", "completa", "único"
  ];

  const [categoria, setCategoria] = useState("cabelo");
  const [tipo, setTipo] = useState("curto");
  const [descricao, setDescricao] = useState("corte");
  const [quantidade, setQuantidade] = useState("1");
  const [valor, setValor] = useState("");

  function salvar() {
    servicosStore.adicionar({
      categoria,
      tipo,
      descricao,
      quantidade: Number(quantidade),
      valor: Number(valor),
    });

    router.back();
  }

  return (
    <LinearGradient colors={["#000", "#111", "#8A1F7A", "#D90000"]} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.titulo}>Novo Serviço</Text>

        <Text style={styles.label}>Categoria</Text>
        <Picker selectedValue={categoria} onValueChange={setCategoria} style={styles.picker}>
          {categorias.map((c) => <Picker.Item label={c} value={c} key={c} />)}
        </Picker>

        <Text style={styles.label}>Tipo</Text>
        <Picker selectedValue={tipo} onValueChange={setTipo} style={styles.picker}>
          {tipos.map((t) => <Picker.Item label={t} value={t} key={t} />)}
        </Picker>

        <Text style={styles.label}>Descrição</Text>
        <Picker selectedValue={descricao} onValueChange={setDescricao} style={styles.picker}>
          {descricoes.map((d) => <Picker.Item label={d} value={d} key={d} />)}
        </Picker>

        <TextInput
          style={styles.input}
          placeholder="Quantidade"
          keyboardType="numeric"
          value={quantidade}
          onChangeText={setQuantidade}
        />

        <TextInput
          style={styles.input}
          placeholder="Valor R$"
          keyboardType="numeric"
          value={valor}
          onChangeText={setValor}
        />

        <View style={styles.buttonsRow}>
          <TouchableOpacity style={styles.btnVoltar} onPress={() => router.back()}>
            <Text style={styles.btnVoltarTxt}>Cancelar</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.btnSalvar} onPress={salvar}>
            <Text style={styles.btnSalvarTxt}>Salvar</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },

  picker: {
    backgroundColor: "#fff",
    marginBottom: 15,
    borderRadius: 8,
  },

  titulo: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 25,
  },

  label: { color: "#fff", marginBottom: 5, marginTop: 10 },

  input: {
    backgroundColor: "rgba(255,255,255,0.9)",
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
  },

  buttonsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },

  btnVoltar: { padding: 15 },
  btnVoltarTxt: { color: "#fff", fontSize: 16 },

  btnSalvar: {
    padding: 15,
    backgroundColor: "#28a745",
    borderRadius: 10,
  },
  btnSalvarTxt: { color: "#fff", fontSize: 16, fontWeight: "bold" },
});
