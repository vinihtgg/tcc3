import { ScrollView, StyleSheet, Image, Text, TextInput, TouchableOpacity, View, } from 'react-native';

import { useNavigation } from '@react-navigation/native';

import logo from '../../assets/logo.jpeg.jpeg';

export function CreateAccount() {
  const navigation = useNavigation();

  return (
    <ScrollView style={styles.scrollView}>
      <Image source={logo} style={styles.logo} />
      <Text style={styles.title}>
        Bem-vindo ao <Text style={{ color: 'purple' }}> Emporio do Açaí</Text>
      </Text>

      <Text>Endereço de email</Text>
      <TextInput 
        placeholder="email@exemplo.com" 
        placeholderTextColor="#6b7280"
        style={styles.inputControl}/>

      <Text>Senha</Text>
      <TextInput 
        placeholder="**"
        placeholderTextColor="#6b7280"
        style={styles.inputControl}/>

      <TouchableOpacity>
        <View style={styles.button}>
           <Text style={styles.textButton}>Entar</Text>
        </View>
      </TouchableOpacity>
      <TouchableOpacity>
         <Text style={styles.forget}> Esqueceu a senha?</Text>
      </TouchableOpacity>
      <TouchableOpacity> onPress={()=>navigation.navigate( "CreateAccount")}>
        <Text style={styles.create}>Não possui conta? Criar</Text>
      </TouchableOpacity>
      
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  forget:{
    fontSize:16,
    fontWeight:"600",
    textAlign:"center",
},
  create:{
    fontSize:16,
    fontWeight:'600',
    textAlign:'center',
    color:'#075eec'
},
  button:{
    alignItems:"center",
    backgroundColor:"#e8ec",
    borderRadius:30,
    paddingHorizontal:20,
    paddingVertical:10,
  },
  textButton:{
   clor:'white',
  },
  inputControl: {
    heigth: 50,
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#C9D2DB',
    borderStyle: 'solid',
    rontsize: 15,
    tontWeight: '500',
    color: '#222',
    paddingHorizontal: 16,
  },
  scrollView: {
    flex: 1,
    backgroundColor: '#e8ecf4',
    paddingHorizontal:16,
  },
  logo: {
    width: 80,
    height: 80,
    alignSelf: 'center',
    marginBottom: 36,
    marginTop: 24,
  },
  title: {
    textAlign: 'center',
    fontSize: 32,
    lineHeight: 36,
    fontWeight: '500',
    color: '#1D2A32',
  },
});