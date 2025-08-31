import { TouchableOpacity, View, StyleSheet, Text, Image } from "react-native";

export default function CardHorizontal(props){
    return(
        <View style={styles.card}>
            <Image  source={props.image} style={styles.img} />
            <Text style={styles.text} > {props.nome} </Text>
            <Text style={styles.text} > {props.preco} </Text>
            <TouchableOpacity style={styles.btn} >
                <Text style={styles.btnText} >Comprar</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
  card: {
    width: 200,
    height: 250,
    margin: 0,
    alignItems: "center",
    borderRadius: 15,
    backgroundColor: "#fafaf4ff",
    padding: 10,
  },
  img: {
    width: "100%",
    height: 120,
    borderRadius: 10,
    resizeMode: "cover",
  },
  text: {
    fontSize: 16,
    marginVertical: 0,
    fontWeight: "bold",
  },
  btn: {
    marginTop: 10,
    backgroundColor: "yellow",
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  btnText: {
    color: "#080808ff",
    fontWeight: "bold",
  },
});

