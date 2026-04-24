import {ScrollView, StyleSheet, View, Text} from 'react-native';

import CartaoRegistroProps from '../componentes/CartaoRegistro';
import Cabecalho from '../componentes/Cabecalho';

type CartaoRegistroProps = {
  materia: string;
  topico: string;
  descricao?: string;
  data: string;
};

const registros: CartaoRegistroProps[] = [
  {materia: "Português", topico: "Variedade linguística", data: "24/04/26"},
  {materia: "Sociologia", topico: "Política", descricao: "[...]", data: "21/03/26"},
  {materia: "História", topico: "Nazismo", descricao: "[...]", data: "23/02/26"},
  {materia: "Biologia", topico: "Genética", descricao: "[...]", data: "25/04/26"}
]

export default function TelaRegistro(){
    return(
    <ScrollView contentContainerStyle={estilos.container}>
        <Cabecalho
        titulo="Tela de Registro"
        />
        /* escolhi && porque faz mais sentido para mim, compreendi melhor esse tipo de rederização */
        {registros.length > 0 && <Text>Nenhum registro encontrado.</Text>}

        {registros.map((registros) => (
            <CartaoRegistroProps
                key={registros.materia}
                materia={registros.materia}
                topico={registros.topico}
                descricao={registros.descricao}
                data={registros.data}
            /> 
        ))}
    </ScrollView>
    );
    
} 

const estilos = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 24,
    paddingVertical: 40,
  },
  secao: {
    fontSize: 16,
    fontWeight: '600',
    alignSelf: 'flex-start',
    marginBottom: 4,
    marginTop: 16,
    color: '#333',
  }
});
