// app/profissionais-editar.js
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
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
import { profissionaisStore } from "../utils/profissionaisStore";

export default function ProfissionaisEditar() {
  const router = useRouter();
  const { id } = useLocalSearchParams();

  const [profissional, setProfissional] = useState(null);

  useEffect(() => {
    const p = profissionaisStore.buscarPorId(Number(id));
    setProfissional({ ...p });
  }, [id]);

  if (!profissional) return null;

  function salvar() {
    profissionaisStore.atualizar(profissional);
    router.back();
  }

  function excluir() {
    Alert.alert(
      "Excluir",
      "Tem certeza que deseja remover este profissional?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Excluir",
          style: "destructive",
          onPress: () => {
            profissionaisStore.excluir(profissional.id);
            router.replace("/(tabs)/profissionais");
          },
        },
      ]
    );
  }

  return (
    <LinearGradient colors={["#000", "#111", "#8A1F7A", "#D90000"]} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.titulo}>Editar Profissional</Text>

        {/* CAMPOS */}
        <TextInput
          style={styles.input}
          value={profissional.nome}
          placeholder="Nome"
          onChangeText={(t) => setProfissional({ ...profissional, nome: t })}
        />

        <TextInput
          style={styles.input}
          value={profissional.telefone}
          placeholder="Telefone"
          onChangeText={(t) => setProfissional({ ...profissional, telefone: t })}
        />

        <TextInput
          style={styles.input}
          value={profissional.cpf}
          placeholder="CPF"
          onChangeText={(t) => setProfissional({ ...profissional, cpf: t })}
        />

        <TextInput
          style={styles.input}
          value={profissional.nascimento}
          placeholder="Data de nascimento"
          onChangeText={(t) => setProfissional({ ...profissional, nascimento: t })}
        />

        <TextInput
          style={styles.input}
          value={profissional.email}
          placeholder="Email"
          onChangeText={(t) => setProfissional({ ...profissional, email: t })}
        />

        <TextInput
          style={styles.input}
          value={String(profissional.porcentagemPagamento)}
          placeholder="% Comissão"
          keyboardType="numeric"
          onChangeText={(t) =>
            setProfissional({ ...profissional, porcentagemPagamento: Number(t) })
          }
        />

        <TextInput
          style={styles.input}
          value={profissional.telefoneEmergencia}
          placeholder="Telefone de emergência"
          onChangeText={(t) =>
            setProfissional({ ...profissional, telefoneEmergencia: t })
          }
        />

        {/* BOTÕES */}
        <View style={styles.buttonsRow}>
          <TouchableOpacity style={styles.btnVoltar} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
            <Text style={styles.btnVoltarText}>Voltar</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.btnSalvar} onPress={salvar}>
            <Ionicons name="checkmark-circle" size={26} color="#fff" />
            <Text style={styles.btnSalvarText}>Salvar</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.btnExcluir} onPress={excluir}>
          <MaterialIcons name="delete" size={26} color="#fff" />
          <Text style={styles.btnExcluirText}>Excluir</Text>
        </TouchableOpacity>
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
    marginTop: 10,
  },
  btnVoltar: { flexDirection: "row", alignItems: "center", padding: 15 },
  btnVoltarText: { color: "#fff", marginLeft: 5, fontSize: 16 },
  btnSalvar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#28a745",
    padding: 15,
    borderRadius: 10,
  },
  btnSalvarText: { color: "#fff", marginLeft: 5, fontSize: 16 },
  btnExcluir: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#c70000",
    padding: 15,
    borderRadius: 10,
    marginTop: 30,
    justifyContent: "center",
  },
  btnExcluirText: { color: "#fff", marginLeft: 10, fontSize: 18 },
});
