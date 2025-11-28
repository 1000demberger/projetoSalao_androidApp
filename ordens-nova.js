// app/ordens-nova.js
import { Picker } from "@react-native-picker/picker";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

import { clientesStore } from "../utils/clientesStore";
import { ordensStore } from "../utils/ordensStore";
import { profissionaisStore } from "../utils/profissionaisStore";
import { servicosStore } from "../utils/servicosStore";

export default function NovaOS() {
  const router = useRouter();

  const [clientes, setClientes] = useState([]);
  const [profissionais, setProfissionais] = useState([]);
  const [servicos, setServicos] = useState([]);

  const [cliente, setCliente] = useState("");
  const [profissional, setProfissional] = useState("");
  const [servico, setServico] = useState("");
  const [data, setData] = useState("");
  const [hora, setHora] = useState("");
  const [valor, setValor] = useState("");
  const [status, setStatus] = useState("Aberta");

  useEffect(() => {
    // carregar listas dos stores (se existirem)
    try {
      const c = clientesStore.listar ? clientesStore.listar() : clientesStore.lista || [];
      const p = profissionaisStore.listar ? profissionaisStore.listar() : profissionaisStore.lista || [];
      const s = servicosStore.listar ? servicosStore.listar() : servicosStore.lista || [];

      setClientes(Array.isArray(c) ? c : []);
      setProfissionais(Array.isArray(p) ? p : []);
      setServicos(Array.isArray(s) ? s : []);

      // preselecionar primeiro item quando existir
      if ((c || []).length > 0) setCliente((c || [])[0].nome ?? (c || [])[0].id ?? "");
      if ((p || []).length > 0) setProfissional((p || [])[0].nome ?? (p || [])[0].id ?? "");
      if ((s || []).length > 0) setServico((s || [])[0].descricao ?? (s || [])[0].id ?? "");
    } catch (e) {
      // se algum store não existir ou não tiver listar(), ignora silenciosamente
      setClientes([]);
      setProfissionais([]);
      setServicos([]);
    }
  }, []);

  function validarCampos() {
    if (!cliente) {
      Alert.alert("Atenção", "Selecione um cliente.");
      return false;
    }
    if (!profissional) {
      Alert.alert("Atenção", "Selecione um profissional.");
      return false;
    }
    if (!servico) {
      Alert.alert("Atenção", "Selecione um serviço.");
      return false;
    }
    if (!data) {
      Alert.alert("Atenção", "Informe a data.");
      return false;
    }
    if (!hora) {
      Alert.alert("Atenção", "Informe a hora.");
      return false;
    }
    if (!valor) {
      Alert.alert("Atenção", "Informe o valor.");
      return false;
    }
    return true;
  }

  function salvar() {
    if (!validarCampos()) return;

    // salva a ordem (armazenamos os rótulos para apresentação; se preferir ids, altere)
    const nova = {
      cliente,
      profissional,
      servico,
      data,
      hora,
      valor: String(valor),
      status,
    };

    ordensStore.adicionar(nova);

    Alert.alert("Sucesso", "Ordem de serviço criada.", [
      { text: "OK", onPress: () => router.back() },
    ]);
  }

  return (
    <LinearGradient colors={["#000", "#3b0a2a", "#ff0048"]} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.titulo}>Nova Ordem de Serviço</Text>

        <Text style={styles.label}>Cliente</Text>
        <View style={styles.pickerWrap}>
          <Picker
            selectedValue={cliente}
            onValueChange={(v) => setCliente(v)}
            style={styles.picker}
          >
            <Picker.Item label="-- selecione --" value="" />
            {clientes.map((c) => (
              // usamos o nome como label e value para facilitar na apresentação
              <Picker.Item key={c.id} label={c.nome} value={c.nome} />
            ))}
          </Picker>
        </View>

        <Text style={styles.label}>Profissional</Text>
        <View style={styles.pickerWrap}>
          <Picker
            selectedValue={profissional}
            onValueChange={(v) => setProfissional(v)}
            style={styles.picker}
          >
            <Picker.Item label="-- selecione --" value="" />
            {profissionais.map((p) => (
              <Picker.Item key={p.id} label={p.nome} value={p.nome} />
            ))}
          </Picker>
        </View>

        <Text style={styles.label}>Serviço</Text>
        <View style={styles.pickerWrap}>
          <Picker
            selectedValue={servico}
            onValueChange={(v) => setServico(v)}
            style={styles.picker}
          >
            <Picker.Item label="-- selecione --" value="" />
            {servicos.map((s) => (
              // se o serviço tiver 'descricao' usamos ela, senão tenta outros campos
              <Picker.Item
                key={s.id}
                label={`${s.categoria ?? ""} • ${s.descricao ?? s.tipo ?? s.id}`}
                value={s.descricao ?? s.tipo ?? s.categoria ?? s.id}
              />
            ))}
          </Picker>
        </View>

        <Text style={styles.label}>Data (dd/mm/aaaa)</Text>
        <TextInput
          placeholder="12/11/2025"
          style={styles.input}
          value={data}
          onChangeText={setData}
        />

        <Text style={styles.label}>Hora</Text>
        <TextInput
          placeholder="14:30"
          style={styles.input}
          value={hora}
          onChangeText={setHora}
        />

        <Text style={styles.label}>Valor R$</Text>
        <TextInput
          placeholder="80.00"
          style={styles.input}
          value={valor}
          onChangeText={setValor}
          keyboardType="numeric"
        />

        <View style={styles.buttonsRow}>
          <TouchableOpacity style={styles.btnCancelar} onPress={() => router.back()}>
            <Text style={styles.btnCancelarTxt}>Cancelar</Text>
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
  container: { padding: 20, paddingBottom: 60 },

  titulo: {
    color: "#fff",
    fontSize: 24,
    textAlign: "center",
    marginBottom: 20,
    fontWeight: "bold",
  },

  label: { color: "#fff", marginTop: 10, marginBottom: 6 },

  pickerWrap: {
    backgroundColor: "#fff",
    borderRadius: 10,
    marginBottom: 8,
    overflow: "hidden",
  },
  picker: { height: 48 },

  input: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },

  buttonsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 18,
  },

  btnCancelar: {
    padding: 14,
  },
  btnCancelarTxt: {
    color: "#fff",
    fontSize: 16,
  },

  btnSalvar: {
    backgroundColor: "#ffcc00",
    padding: 14,
    borderRadius: 10,
  },
  btnSalvarTxt: { color: "#000", fontSize: 16, fontWeight: "bold" },
});
