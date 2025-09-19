import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import ScannerScreen from './components/ScannerScreen';

export default function App() {
  const [screen, setScreen] = useState<'menu' | 'scanner'>('menu');

  if (screen === 'menu') {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#14274e' }}>
        <Text style={{ color: '#fff', fontSize: 28, fontWeight: 'bold', marginBottom: 32 }}>TP Escaneo de Códigos</Text>
        <TouchableOpacity
          onPress={() => setScreen('scanner')}
          style={{ backgroundColor: '#fff', padding: 16, borderRadius: 8 }}
        >
          <Text style={{ color: '#14274e', fontWeight: 'bold', fontSize: 18 }}>Escanear Código</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (screen === 'scanner') {
    return <ScannerScreen />;
  }

  return null;
}