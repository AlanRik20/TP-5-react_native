import React, { useState } from 'react';
import { View, Text, Button } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';

export default function ScannerScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [data, setData] = useState('');

  const handleBarcodeScanned = ({ data }:{data:string}) => {
    setScanned(true);
    setData(data);
  };

  if (!permission) return <View />;
  if (!permission.granted) {
    return (
      <View>
        <Text>Solicitando permiso de cámara...</Text>
        <Button title="Conceder permiso" onPress={requestPermission} />
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <CameraView
        style={{ flex: 1 }}
        barcodeScannerSettings={{
          barcodeTypes: ['qr', 'ean13', 'ean8', 'code128'],
        }}
        onBarcodeScanned={scanned ? undefined : handleBarcodeScanned}
      />
      {scanned && (
        <View style={{ position: 'absolute', bottom: 40, left: 0, right: 0, alignItems: 'center' }}>
          <Text style={{ color: '#fff', fontSize: 18 }}>Resultado: {data}</Text>
          <Button title={'Escanear de nuevo'} onPress={() => setScanned(false)} />
        </View>
      )}
    </View>
  );
}