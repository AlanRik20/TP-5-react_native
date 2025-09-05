import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import RegisterScreen from "./components/RegisterScreen";
import LoginFaceScreen from "./components/LoginFaceScreen";

export default function App() {
  const [screen, setScreen] = useState<'menu' | 'register' | 'login' | 'panel'>('menu');

  // Pantalla principal con opciones
  if (screen === 'menu') {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#14274e' }}>
        <Text style={{ color: '#fff', fontSize: 28, fontWeight: 'bold', marginBottom: 32 }}>TP Reconocimiento Facial</Text>
        <TouchableOpacity onPress={() => setScreen('register')} style={{ backgroundColor: '#fff', padding: 16, borderRadius: 8, marginBottom: 16 }}>
          <Text style={{ color: '#14274e', fontWeight: 'bold', fontSize: 18 }}>Registro Facial</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setScreen('login')} style={{ backgroundColor: '#fff', padding: 16, borderRadius: 8 }}>
          <Text style={{ color: '#14274e', fontWeight: 'bold', fontSize: 18 }}>Ingreso por Rostro</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (screen === 'register') {
    return <RegisterScreen onSuccess={() => setScreen('menu')} />;
  }

  if (screen === 'login') {
    return <LoginFaceScreen onSuccess={() => setScreen('panel')} />;
  }

  if (screen === 'panel') {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#14274e' }}>
        <Text style={{ color: '#fff', fontSize: 28, fontWeight: 'bold', marginBottom: 32 }}>Panel de Usuario</Text>
        <TouchableOpacity onPress={() => setScreen('menu')} style={{ backgroundColor: '#fff', padding: 16, borderRadius: 8 }}>
          <Text style={{ color: '#14274e', fontWeight: 'bold', fontSize: 18 }}>Cerrar sesión</Text>
        </TouchableOpacity>
      </View>
    );
  }
}
