import { StyleSheet, Text, View } from 'react-native';

import CardFuncionario from './src/componentes/CardFuncionario'

export default function App() {
  return (
    <View style={styles.container}>
      
      <CardFuncionario nome='leo oliveira' email='leo.oliveira@gmail.com' 
      cargo='Analista de TI' foto='foto01'/>

      <CardFuncionario nome='sandro oliveira' email='sandro.oliveira@gmail.com' 
      cargo='Gerente' foto='foto02'/>
      
      <CardFuncionario nome='luisa oliveira' email='luisa.oliveira@gmail.com' 
      cargo='Escrava' foto='foto03'/>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
