import React, { useRef, useState } from "react";
import { Text, View, TouchableOpacity, Image, Alert } from "react-native";
import { CameraView, CameraType, useCameraPermissions } from "expo-camera";

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView>(null);
  const [facing, setFacing] = useState<CameraType>("back");
  const [photoUri, setPhotoUri] = useState<string | null>(null);

  if (!permission) return <View />;

  if (!permission.granted) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", padding: 16 }}>
        <Text style={{ textAlign: "center", marginBottom: 8 }}>
          Necesitamos tu permiso para usar la cámara
        </Text>
        <TouchableOpacity
          onPress={requestPermission}
          style={{ paddingHorizontal: 16, paddingVertical: 10, backgroundColor: "#14274e", borderRadius: 8 }}
        >
          <Text style={{ color: "#fff", fontWeight: "bold" }}>Conceder permiso</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const takePhoto = async () => {
    try {
      const photo = await cameraRef.current?.takePictureAsync();
      if (photo?.uri) setPhotoUri(photo.uri);
    } catch (e) {
      Alert.alert("Error al tomar la foto");
    }
  };

  const toggleFacing = () => setFacing((f) => (f === "back" ? "front" : "back"));

  return (
    <View style={{ flex: 1 }}>
      {photoUri ? (
        // Vista de previsualización
        <View style={{ flex: 1, backgroundColor: "#000", justifyContent: "center", alignItems: "center" }}>
          <Image source={{ uri: photoUri }} style={{ width: "100%", height: "80%", resizeMode: "contain" }} />
          <View style={{ flexDirection: "row", gap: 12, marginTop: 16 }}>
            <TouchableOpacity onPress={() => setPhotoUri(null)} style={{ padding: 12, backgroundColor: "#222", borderRadius: 8 }}>
              <Text style={{ color: "#fff" }}>Repetir</Text>
            </TouchableOpacity>
            {/* Aquí podrías guardar en galería con expo-media-library */}
          </View>
        </View>
      ) : (
        // Vista de cámara
        <CameraView ref={cameraRef} facing={facing} style={{ flex: 1 }}>
          <View style={{ position: "absolute", bottom: 32, width: "100%", alignItems: "center", gap: 12 }}>
            <TouchableOpacity
              onPress={takePhoto}
              style={{ width: 72, height: 72, borderRadius: 36, backgroundColor: "#ffffffaa", justifyContent: "center", alignItems: "center" }}
            >
              <View style={{ width: 60, height: 60, borderRadius: 30, backgroundColor: "#fff" }} />
            </TouchableOpacity>

            <TouchableOpacity onPress={toggleFacing} style={{ padding: 8, backgroundColor: "#00000066", borderRadius: 8 }}>
              <Text style={{ color: "#fff" }}>Cambiar cámara</Text>
            </TouchableOpacity>
          </View>
        </CameraView>
      )}
    </View>
  );
}
