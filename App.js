import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, Modal, StyleSheet, FlatList } from 'react-native';

export default function App() {
  const [fotoAmpliada, setFotoAmpliada] = useState(null);
  const [modal, setModal] = useState(false);

  // sua lista de abordados aqui
  const abordados = [
    { id: '1', nome: 'Exemplo', foto: 'https://via.placeholder.com/150' }
  ];

  return (
    <View style={styles.container}>
      <FlatList
        data={abordados}
        keyExtractor={item => item.
