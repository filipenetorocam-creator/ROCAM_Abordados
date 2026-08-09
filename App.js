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
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <TouchableOpacity onPress={() => {
            setFotoAmpliada(item.foto);
            setModal(true);
          }}>
            <Image source={{uri: item.foto}} style={{width: 80, height: 80}} />
            <Text style={{color:'#fff'}}>{item.nome}</Text>
          </TouchableOpacity>
        )}
      />

      <Modal visible={modal} transparent={true}>
        <View style={styles.modal}>
          <TouchableOpacity onPress={()=> setModal(false)}>
            <Text style={{color:'white', fontSize:20, marginBottom:20}}>FECHAR X</Text>
          </TouchableOpacity>
          <Image source={{uri: fotoAmpliada}} style={{width:'90%', height:'70%'}} resizeMode="contain" />
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, backgroundColor:'#000', paddingTop:50 },
  modal: { flex:1, backgroundColor:'rgba(0,0,0,0.9)', justifyContent:'center', alignItems:'center' }
});
