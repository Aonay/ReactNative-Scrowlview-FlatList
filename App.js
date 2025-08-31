import { StatusBar } from 'expo-status-bar';
import {FlatList, ImageBackground, ScrollView, Text, View } from 'react-native';
import Style from './styles/style';
import CardH from './components/cardHorizontal'
import CardV from './components/cardVertical'

export default function App() {
  const data =[
            {id:'01',imagem:require('./assets/images/sanduiche1.jpg'),nome:'Presuntao',preco:'C$ 2000'},
            {id:'02',imagem:require('./assets/images/sanduiche2.jpg'),nome:'Presuntinho',preco:'C$ 1000'},
            {id:'03',imagem:require('./assets/images/sanduiche3.jpg'),nome:'Salunto',preco:'C$ 3000'},
            {id:'04',imagem:require('./assets/images/sanduiche4.jpg'),nome:'Preguete',preco:'C$ 8000'},
            {id:'05',imagem:require('./assets/images/sanduiche5.jpg'),nome:'Baisunto',preco:'C$ 5000'},
            {id:'06',imagem:require('./assets/images/sanduiche6.jpg'),nome:'Meiaguete',preco:'C$ 4000'},
          ]

    const data2 =[
            {id:'01',imagem:require('./assets/images/sanduiche1.jpg'),nome:'Presuntao',preco:'C$ 2000'},
            {id:'02',imagem:require('./assets/images/sanduiche2.jpg'),nome:'Presuntinho',preco:'C$ 1000'},
            {id:'03',imagem:require('./assets/images/sanduiche3.jpg'),nome:'Salunto',preco:'C$ 3000'},
            {id:'04',imagem:require('./assets/images/sanduiche4.jpg'),nome:'Preguete',preco:'C$ 8000'},
            {id:'05',imagem:require('./assets/images/sanduiche5.jpg'),nome:'Baisunto',preco:'C$ 5000'},
            {id:'06',imagem:require('./assets/images/sanduiche6.jpg'),nome:'Meiaguete',preco:'C$ 4000'},
          ]

  return (
    <View style={Style.container}>
      <View style={Style.banner}>
        <Text style={{ fontWeight: 'bold',fontSize:20}} >Lanche do Chaves</Text>
      </View>
      

      <View style={{marginTop:0}} >

        <ImageBackground
          source={require('./assets/images/xadrezVermelho.jpg')}
          style={{ width: '100%', paddingVertical: 10, marginTop: 20 }}
          imageStyle={{ borderRadius: 10 }}
        >

          <Text style={{ fontSize: 25, marginStart: 15, fontWeight: 'bold', color: '#000000ff',backgroundColor:'white'}}>Mais Vendidos</Text>
        </ImageBackground>
        

        <FlatList
          data={data}
          renderItem={({item}) =>(
            <CardH image={item.imagem} nome={item.nome} preco={item.preco} />
          )}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
        />    
      </View>

      <View>
        <ImageBackground
          source={require('./assets/images/xadrezRoxo.jpg')}
          style={{ width: '100%', paddingVertical: 10, marginTop: 20 }}
          imageStyle={{ borderRadius: 10 }}
        >

          <Text style={{ fontSize: 25, marginStart: 15, fontWeight: 'bold', color: '#000000ff',backgroundColor:'white'}}>Lançamentos</Text>
        </ImageBackground>

        <ScrollView showsHorizontalScrollIndicator={false} contentContainerStyle={{paddingBottom:50}}>
          {data2.map((item) =>(
            <CardV 
              key={item.id}
              image={item.imagem}
              nome={item.nome}
            />
          ))}

        </ScrollView>


      </View>


      <StatusBar style="auto" />
    </View>
  );
}

