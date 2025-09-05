import React, { useState, useRef } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert, ActivityIndicator } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";

export default function RegisterScreen({ onSuccess }: { onSuccess: () => void }) {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView>(null);
  const [cuil, setCuil] = useState("");
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const takePhoto = async () => {
    try {
      const photo = await cameraRef.current?.takePictureAsync({ skipProcessing: true });
      if (photo?.uri) setPhotoUri(photo.uri);
    } catch (e) {
      Alert.alert("Error al tomar la foto");
    }
  };

  const handleRegister = async () => {
    if (!cuil || !photoUri) {
      Alert.alert("Completa el CUIL y toma una foto");
      return;
    }
    setLoading(true);
    const formData = new FormData();
    formData.append("cuil", cuil);
    formData.append("image", {
      uri: photoUri,
      type: "image/jpeg",
      name: "photo.jpg",
    } as any);
    try {
      const response = await fetch("https://52ve8mm1q0ra.share.zrok.io/register", {
        method: "POST",
        headers: {
          "skip_zrok_interstitial": "true",
          "Content-Type": "multipart/form-data",
        },
        body: formData,
      });
      const result = await response.json();
      if (response.ok) {
        Alert.alert("Registro exitoso");
        onSuccess();
      } else {
        Alert.alert("Error en el registro", result?.message || "Intenta nuevamente");
      }
    } catch (e) {
      Alert.alert("Error de red");
    } finally {
      setLoading(false);
    }
  };

  if (!permission) return <View />;
  if (!permission.granted) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Necesitamos permiso para usar la cámara</Text>
        <TouchableOpacity onPress={requestPermission} style={{ marginTop: 16, backgroundColor: "#14274e", padding: 12, borderRadius: 8 }}>
          <Text style={{ color: "#fff" }}>Conceder permiso</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, padding: 24, backgroundColor: "#14274e" }}>
      <Text style={{ color: "#fff", fontSize: 22, fontWeight: "bold", marginBottom: 16 }}>Registro Facial</Text>
      <TextInput
        placeholder="CUIL"
        value={cuil}
        onChangeText={setCuil}
        style={{ backgroundColor: "#fff", borderRadius: 8, padding: 12, marginBottom: 16 }}
        keyboardType="numeric"
      />
      {!photoUri ? (
        <View style={{ flex: 1 }}>
          <CameraView ref={cameraRef} facing="front" style={{ flex: 1, borderRadius: 16, overflow: "hidden" }}>
            <View style={{ position: "absolute", bottom: 32, width: "100%", alignItems: "center" }}>
              <TouchableOpacity onPress={takePhoto} style={{ width: 72, height: 72, borderRadius: 36, backgroundColor: "#ffffffcc", justifyContent: "center", alignItems: "center" }}>
                <View style={{ width: 60, height: 60, borderRadius: 30, backgroundColor: "#fff" }} />
              </TouchableOpacity>
              <Text style={{ color: "#fff", marginTop: 12 }}>Toma una foto de tu rostro</Text>
            </View>
          </CameraView>
        </View>
      ) : (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <Text style={{ color: "#fff", marginBottom: 12 }}>Foto tomada</Text>
          <TouchableOpacity onPress={() => setPhotoUri(null)} style={{ backgroundColor: "#fff", padding: 10, borderRadius: 8, marginBottom: 16 }}>
            <Text style={{ color: "#14274e" }}>Repetir foto</Text>
          </TouchableOpacity>
        </View>
      )}
      <TouchableOpacity onPress={handleRegister} style={{ backgroundColor: "#fff", padding: 16, borderRadius: 8, marginTop: 16 }} disabled={loading}>
        {loading ? <ActivityIndicator color="#14274e" /> : <Text style={{ color: "#14274e", fontWeight: "bold" }}>Registrar</Text>}
      </TouchableOpacity>
    </View>
  );
}
