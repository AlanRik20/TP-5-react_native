import React from "react";
import { Text, View, TouchableOpacity, Image } from "react-native";

interface SuccessScreenProps {
  photoUri: string | null;
  onLogout: () => void;
}

export default function SuccessScreen({ photoUri, onLogout }: SuccessScreenProps) {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#14274e" }}>
      <Text style={{ fontSize: 28, color: "#fff", fontWeight: "bold", marginBottom: 24 }}>¡Bienvenido!</Text>
      <Text style={{ color: "#fff", fontSize: 18, marginBottom: 32 }}>Login por reconocimiento facial exitoso.</Text>
      {photoUri && (
        <Image source={{ uri: photoUri }} style={{ width: 180, height: 240, borderRadius: 16, marginBottom: 32 }} />
      )}
      <TouchableOpacity onPress={onLogout} style={{ backgroundColor: "#fff", paddingHorizontal: 24, paddingVertical: 12, borderRadius: 8 }}>
        <Text style={{ color: "#14274e", fontWeight: "bold" }}>Cerrar sesión</Text>
      </TouchableOpacity>
    </View>
  );
}
