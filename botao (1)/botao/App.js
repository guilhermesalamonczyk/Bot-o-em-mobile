import React from 'react';
import { View, Button, TouchableOpacity, Text, Alert, StyleSheet } from 'react-native';

export default function App() {
  const handlePress = () => {
    Alert.alert("Alerta", "Alta tempestade em Cianorte procure um abrigo URGENTE!");
  };

  return (
    <View style={styles.container}>
      {/* Usando o Button */}
     
      />

      {/* Espaço entre os botões */}
      <View style={{ height: 30 }} />

      {/* Usando TouchableOpacity */}
      <TouchableOpacity style={styles.touchableButton} onPress={handlePress}>
        <Text style={styles.buttonText}>Clique aqui </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  touchableButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 19,
    paddingHorizontal: 25,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 21,
    fontWeight: 'bold',
  },
});
