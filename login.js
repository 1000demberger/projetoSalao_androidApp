import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  function entrar() {
    router.replace("/(tabs)");
  }

  return (
    <LinearGradient
      colors={["#000000", "#ff007f", "#ff1a1a"]}
      style={styles.container}
    >
      <View style={styles.box}>
        <Text style={styles.titulo}>Bem-vindo</Text>

        <TextInput
          placeholder="Email"
          placeholderTextColor="#999"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
        />

        <TextInput
          placeholder="Senha"
          placeholderTextColor="#999"
          style={styles.input}
          secureTextEntry
          value={senha}
          onChangeText={setSenha}
        />

        <TouchableOpacity style={styles.btn} onPress={entrar}>
          <Text style={styles.btnTxt}>Entrar</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  box: {
    marginTop: 120,
    padding: 25,
    marginHorizontal: 20,
    borderRadius: 20,
    backgroundColor: "rgba(0,0,0,0.5)",
    elevation: 10,
  },

  titulo: {
    color: "#fff",
    fontSize: 34,
    textAlign: "center",
    marginBottom: 40,
    fontWeight: "bold",
    textShadowColor: "#ff0099",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },

  input: {
    backgroundColor: "#ffffff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    fontSize: 16,
  },

  btn: {
    backgroundColor: "#ffcc00",
    padding: 15,
    borderRadius: 12,
    marginTop: 10,
    elevation: 10,
  },

  btnTxt: {
    fontSize: 20,
    textAlign: "center",
    fontWeight: "bold",
  },
});
