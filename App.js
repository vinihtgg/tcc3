import { AppRoutes } from "./src/pages/routes/index";
import { useFonts } from 'expo-font'
// ⚠️ Importe o componente Text do react-native
import { Text } from 'react-native'; 


// 1. Defina a fonte padrão que deseja usar.
const defaultFontFamily = "MyCustomFont2";

// 2. Modifique as propriedades padrão do componente Text.
//    Isso afeta todos os componentes <Text> que não especificarem 'fontFamily'
if (Text.defaultProps == null) {
  Text.defaultProps = {};
}
Text.defaultProps.style = [
  {
    fontFamily: defaultFontFamily,
  },
  Text.defaultProps.style, // Mantenha outros estilos padrão se existirem
];

// Opcional: Você pode fazer o mesmo para o componente View se quiser 
// aplicar outros estilos padrão, mas a fonte deve ser aplicada apenas ao Text.

export default function App(){
  let [ fontsLoaded] = useFonts({
    "MyCustomFont": require("./src/assets/Nosifer-Regular.ttf"),
    "MyCustomFont2": require("./src/assets/Chango-Regular.ttf") // <- Esta é a nova fonte padrão
  })

  if (!fontsLoaded){
    return null;
  }

  // Todos os textos dentro de <AppRoutes/> agora usarão "MyCustomFont2" 
  // a menos que você defina explicitamente outra fontFamily no estilo.
  return <AppRoutes/>;
}