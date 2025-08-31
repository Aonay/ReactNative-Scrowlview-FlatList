import {Text,Image,TouchableOpacity,View,StyleSheet} from "react-native"

export default function CardVertical(props){
  return (
    <View style={styles.card}>
      <Text style={styles.text}>{props.nome}</Text>
      <View style={styles.imageContainer}>
        <Image source={props.image} style={styles.img} />
        <TouchableOpacity style={styles.btn}>
          <Text style={styles.btnText}>Conheça</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}


const styles = StyleSheet.create({
  card: {
    alignSelf:'center',
    width: '100%',
    height: 350,
    marginVertical: 15,
    alignItems: "center",
    borderRadius: 10,
    backgroundColor: "#fafaf4ff",
    padding: 10,
    overflow:"hidden"
  },
    imageContainer: {
    width: "100%",
    aspectRatio: 16 / 9,
    position: "relative",
    borderRadius:10,
    overflow:"hidden"

    },
  img: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  text: {
    fontSize: 25,
    marginVertical: 5,
    fontWeight: "bold",
    alignSelf:"flex-start"
  },
  btn: {
    position: "absolute", 
    bottom: 10,           
    right: 10,           
    backgroundColor: "yellow",
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  btnText: {
    color: "#0c0c0cff",
    fontWeight: "bold",
  },
});
