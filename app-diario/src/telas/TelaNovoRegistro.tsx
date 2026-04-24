import {ScrollView, StyleSheet, View, Text, TextInput} from 'react-native';

import CartaoRegistroProps from '../componentes/CartaoRegistro';
import Cabecalho from '../componentes/Cabecalho';

type LoginPressProps = {
  onPress: () => void;
};

export default function TelaRegistro(){
    return(
        <ScrollView contentContainerStyle={estilos.container}>
            <Cabecalho
                titulo="Novo Registro"
            />

            <Text>Nome da matéria</Text>
            <TextInput />
            <Text>Nome do tópico</Text>
            <TextInput />
            <Text>Descrição</Text>
            <TextInput />
            <Text>Data</Text>
            <TextInput />

            <View style={estilos.container}>
      <Text style={estilos.titulo}></Text>

      <Text style={estilos.rotulo}>EmailNome da matéria</Text>
      <TextInput

      />

      <Text style={estilos.rotulo}>SenhaNome do tópico</Text>
      <TextInput
        
      />

    </View>
            
        </ScrollView>
    );
    
} 

const estilos = StyleSheet.create({
  container: {
    width: '100%',
    marginTop: 16,
  },
  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'center',
  },
  rotulo: {
    fontSize: 14,
    color: '#333',
    marginBottom: 4,
    marginTop: 8,
  },
  entrada: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 8,
    padding: 10,
    fontSize: 14,
  },
  botao: {
    backgroundColor: '#4A90D9',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    marginTop: 16,
  },
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
  },
});
