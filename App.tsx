import React, { useRef, useState } from "react";
import { Text, View, TouchableOpacity, Image, Alert } from "react-native";
import { CameraView, CameraType, useCameraPermissions } from "expo-camera";
export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView>(null);
  const [isLoginStarted, setIsLoginStarted] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  // Pantalla de login inicial
  if (!isLoginStarted) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#14274e",
        }}
      >
        
        <Text
          style={{
            fontSize: 24,
            color: "#fff",
            marginBottom: 32,
            fontWeight: "bold",
          }}
          >
          Reconocimiento Facial
        </Text>
        <TouchableOpacity
          onPress={() => setIsLoginStarted(true)}
          style={{
            backgroundColor: "#fff",
            paddingHorizontal: 32,
            paddingVertical: 16,
            borderRadius: 8,
          }}
        >
          
          <Text style={{ color: "#14274e", fontWeight: "bold", fontSize: 18 }}>
            Iniciar sesión
          </Text>
        </TouchableOpacity>
      </View>
    );
  }
  // Solicitar permiso de cámara
  if (!permission) return <View />;
  if (!permission.granted) {
    return (
      <View
        style={{
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
          padding: 16,
        }}
      >
        
        <Text style={{ textAlign: "center", marginBottom: 8 }}>
          
          Necesitamos tu permiso para usar la cámara
        </Text>
        <TouchableOpacity
          onPress={requestPermission}
          style={{
            paddingHorizontal: 16,
            paddingVertical: 10,
            backgroundColor: "#14274e",
            borderRadius: 8,
          }}
        >
          
          <Text style={{ color: "#fff", fontWeight: "bold" }}>
            Conceder permiso
          </Text>
        </TouchableOpacity>
      </View>
    );
  }
  const takePhoto = async () => {
    try {
      const photo = await cameraRef.current?.takePictureAsync({
        skipProcessing: true,
      });
      if (photo?.uri) {
        setPhotoUri(photo.uri);
        setTimeout(() => {
          setIsLoggedIn(true);
        }, 1200);

      }
    } catch (e) {
      Alert.alert("Error al tomar la foto");
    }
  };
  if (isLoggedIn) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#14274e",
        }}
      >
        
        <Text
          style={{
            fontSize: 28,
            color: "#fff",
            fontWeight: "bold",
            marginBottom: 24,
          }}
        >
          ¡Bienvenido!
        </Text>
        <Text style={{ color: "#fff", fontSize: 18, marginBottom: 32 }}>
          Login por reconocimiento facial exitoso.
        </Text>
        {photoUri && (
          <Image
            source={{ uri: photoUri }}
            style={{
              width: 180,
              height: 240,
              borderRadius: 16,
              marginBottom: 32,
            }}
          />
        )}
        <TouchableOpacity
          onPress={() => {
            setIsLoginStarted(false);
            setIsLoggedIn(false);
            setPhotoUri(null);
          }}
          style={{
            backgroundColor: "#fff",
            paddingHorizontal: 24,
            paddingVertical: 12,
            borderRadius: 8,
          }}
        >
          
          <Text style={{ color: "#14274e", fontWeight: "bold" }}>
            Cerrar sesión
          </Text>
        </TouchableOpacity>
      </View>
    );
  }
  return (
    <View style={{ flex: 1, backgroundColor: "#000" }}>
      
      <CameraView ref={cameraRef} facing="front" style={{ flex: 1 }}>
        
        <View
          style={{
            position: "absolute",
            bottom: 48,
            width: "100%",
            alignItems: "center",
          }}
        >
          
          <TouchableOpacity
            onPress={takePhoto}
            style={{
              width: 80,
              height: 80,
              borderRadius: 40,
              backgroundColor: "#ffffffcc",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            
            <View
              style={{
                width: 64,
                height: 64,
                borderRadius: 32,
                backgroundColor: "#fff",
              }}
            />
          </TouchableOpacity>
          <Text style={{ color: "#fff", marginTop: 16, fontSize: 16 }}>
            Coloca tu rostro en el recuadro y presiona el botón
          </Text>
        </View>
      </CameraView>
    </View>
  );
}
