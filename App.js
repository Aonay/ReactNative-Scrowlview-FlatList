import { StatusBar } from 'expo-status-bar';
import {ScrollView, Text, View } from 'react-native';
import Style from './styles/style';
import CardH from './components/cardHorizontal'

export default function App() {
  return (
    <View style={Style.container}>
      <View style={Style.banner}>
        <Text style={{ fontWeight: 'bold',fontSize:20}} >Lanche do Chaves</Text>
      </View>
      

      <View style={{marginTop:20}} >
        <Text style={{ fontSize:18,marginBottom:10, marginStart:15}}>Lista Horizontal</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <CardH nome="Sanduíche" preco="R$ 10,00" />
          <CardH nome="X-Burguer" preco="R$ 12,00" />
          <CardH nome="X-Tudo" preco="R$ 15,00" />
          <CardH  nome="Sanduíche" preco="R$ 10,00" />
          <CardH  nome="Sanduíche" preco="R$ 10,00" />
        </ScrollView>

      </View>

      <View>
        <Text>Lista Vertical</Text>


      </View>


      <StatusBar style="auto" />
    </View>
  );
}

