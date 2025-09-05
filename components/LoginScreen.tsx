import React,{useState} from "react";
import { Text, View, TouchableOpacity, TextInput } from "react-native";

interface LoginScreenProps {
  onStart: () => void;
}

export default function LoginScreen({ onStart }: LoginScreenProps) {
    const [number, setNumber] = useState("");

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#14274e" }}>
      <Text style={{ fontSize: 24, color: "#fff", marginBottom: 32, fontWeight: "bold" }}>Reconocimiento Facial</Text>
   <TextInput
    style={{ color: "#14274e", fontWeight: "bold", fontSize: 18, backgroundColor:"white", marginBottom:30}}
          value={number}
          onChangeText={setNumber}
          placeholder="Ingrese su cuil"
          keyboardType="numeric"
        />
      <TouchableOpacity
        onPress={onStart}
        style={{ backgroundColor: "#fff", paddingHorizontal: 32, paddingVertical: 16, borderRadius: 8 }}
      >
        <Text style={{ color: "#14274e", fontWeight: "bold", fontSize: 18 }}>Iniciar sesión</Text>
      </TouchableOpacity>
    </View>
  );
}
