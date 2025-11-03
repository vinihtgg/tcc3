import{
  ScrollView,
  StyleSheet,
  Image,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { useNavigation } from "@react-navigation/native";

import logo from "../../assets/logo.jpeg.jpeg";

export function CreatAccount(){
  const navigation = useNavigation();

  return(
    <ScrollView style={styles.scrollView}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={{ margin:20, position: "absolute"}}>Voltar</Text>
      </TouchableOpacity>
      <Image source={logo} style={styles.logo} />
      <Text style={styles.title}>
        Criar conta no <Text style={{color:"pink"}}>emporio do açaí</Text>
      </Text>

      <Text>Nome</Text>
      <TextInput
        placeholder="heloisa"
        placeholderTextColor="#6b7280"
        style={styles.inputControl}
      />
      <Text>Endereço de email</Text>
      <TextInput
        placeholder="email@exemplo.com"
        placeholderTextColor="#6b7380"
        style={styles.inputControl}
      />
      <Text>Senha</Text>
      <TextInput
        placeholderTextColor="***********"
        placeholderTextColor="#6b7280"
        style={styles.inputControl}
      />
      <Text>Telefone</Text>
      <TextInput
        placeholder="(44) 99999-9999"
        placeholderTextColor="#6b7280"
        style={styles.inputControl}
      />
      <TouchableOpacity onPress={() => navigation.navigate("Home")}>
        <View style={styles.button}>
          <Text style={stylesextButton}>Criar</Text>
        </View>
      </TouchableOpacity>
    </ScrollView>
  );
}


const styles = StyleSheet.create({
  forget: {
    fontSize: 16,
    fontHeight: "600",
    textAlingn:"center",
    marginVertical:16,
  },
  create:{
    fontSize: 16,
    fontHeight:"600",
    textAlingn:"center",
    color:"#075EEC",
    marginVertical: 16,
  },
  button:{
    alingItems:"center",
    backgroundColor:"#075eec",
    borderRadius: 30,
    paddingHorizontal:20,
    paddingVertical:10,
  },
  textButton:{
    color:"white",
  },
  inputControl:{
    height:50,
    backgroundColor:"#fff",
    borderRadius:12,
    borderWidth:1,
    borderColor:"#C9D2DB",
    borderStyle:"solid",
    fontSize:15,
    fontWeight:"500",
    color:"#222",
    paddingHorizontal:16,
    marginBottom:16,
    marginTop:5,
  },
  scrollView:{
    flex:1,
    backgroundColor:"#e8ecf4",
    paddingHorizontal:16,
  },
  logo:{
    width:80,
    height:80,
    alignSelf:"center",
    marginBottom:36,
    marginTop:24,
  },
  title:{
    textAlingn:"center",
    fontSize:32,
    lineHeight:"500",
    color:"#1D2A32",
  },
});









