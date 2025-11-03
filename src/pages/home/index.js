import React, { useRef, useEffect, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Image,
  Text,
  Dimensions,
  View,
  FlatList,
  TouchableOpacity,
  Modal,
  Alert,
} from 'react-native';

import { Checkbox } from 'react-native-paper';
import { Footer } from '../footer';
import { Ionicons } from '@expo/vector-icons';
import {
  Menu,
  MenuOptions,
  MenuOption,
  MenuTrigger,
  MenuProvider,
} from 'react-native-popup-menu';

const { width } = Dimensions.get('window');
const ITEM_WIDTH = width * 0.85; 
const ITEM_HEIGHT = width * 0.9;

import item1 from '../../assets/item1.jpeg';
import item2 from '../../assets/item2.jpeg';
import item3 from '../../assets/item3.jpeg';
import logo from '../../assets/logo.jpeg.jpeg';

const STATIC_MAP_IMAGE = { uri: 'https://i.imgur.com/e80rE8y.png' }; 

// --- Dados (Mantidos) ---
const carouselData = [
  { id: 1, title: 'Logo Empório', image: item1, description: 'empório do açaí' },
  { id: 2, title: 'Açaí Delicioso', image: item2, description: 'empório do açaí' },
  { id: 3, title: 'Opções de Copos', image: item3, description: 'empório do açaí' },
];

const creamToppingsData = [
  'Creme de oreo',
  'Creme de Ovomaltini',
  'Creme de Amendoim',
  'Leite Ninho',
  'Leite Condensado',
];

const fruitToppingsData = [
  "Morango",
  'Banana',
  'kiwi',
  'Manga',
];

const combosData = [
  { name: 'Explosão de Morango', description: 'Açaí com morango, leite condensado e granola' },
  { name: 'Energia Tropical', description: 'Açaí com banana, kiwi e creme de amendoim' },
  { name: 'Sensação Crocante', description: 'Açaí com creme de Ovomaltine, morango e granola' },
];

const allToppingsData = [...creamToppingsData, ...fruitToppingsData];

const cupPrices = {
  '300ml': 15.00,
  '400ml': 15.00,
  '500ml': 15.00,
};

// --- Componente Principal ---
export function Home({ navigation, cartItems, setCartItems }) {
  const flatListRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [copoSelecionado, setCopoSelecionado] = useState('');
  const [acompanhamentos, setAcompanhamentos] = useState([]);
  const [modalVisible, setModalVisible] = useState(null);
  const [avisoModalVisible, setAvisoModalVisible] = useState(false);
  const [avisoTexto, setAvisoTexto] = useState('');
  
  const temComboSelecionado = combosData.some(combo => acompanhamentos.includes(combo.name));
  const temAcompanhamentoSelecionado = allToppingsData.some(acomp => acompanhamentos.includes(acomp));

  useEffect(() => {
    const scrollInterval = setInterval(() => {
      const nextIndex = (currentIndex + 1) % carouselData.length;
      if (flatListRef.current) {
        flatListRef.current.scrollToIndex({
          index: nextIndex,
          animated: true,
        });
      }
      setCurrentIndex(nextIndex);
    }, 3000);

    return () => clearInterval(scrollInterval);
  }, [currentIndex]);
  
  const carouselItem = ({ item }) => (
    <View style={styles.carouselCard}>
      <Text style={styles.carouselTitle}>{item.title}</Text>
      <Image source={item.image} style={styles.carouselImage} />
      <Text style={styles.carouselDescription}>{item.description}</Text>
    </View>
  );
  
  const handleScroll = (event) => {
    const contentOffsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(contentOffsetX / (ITEM_WIDTH + 20)); 
    setCurrentIndex(index);
  };
  
  const Pagination = () => {
    return (
      <View style={styles.paginationContainer}>
        {carouselData.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              { backgroundColor: index === currentIndex ? 'white' : 'rgba(255, 255, 255, 0.5)' },
            ]}
          />
        ))}
      </View>
    );
  };

  const adicionarOuRemoverAcompanhamentos = (item) => {
    if (temComboSelecionado && !acompanhamentos.includes(item)) {
      setAvisoTexto('Você não pode adicionar acompanhamentos se já escolheu um combo.');
      setAvisoModalVisible(true);
      return;
    }

    setAcompanhamentos((prevAcompanhamentos) => {
      if (prevAcompanhamentos.includes(item)) {
        return prevAcompanhamentos.filter(
          (acompanhamento) => acompanhamento !== item
        );
      } else {
        return [...prevAcompanhamentos, item];
      }
    });
  };

  const adicionarOuRemoverCombos = (comboName) => {
    if (temAcompanhamentoSelecionado && !acompanhamentos.includes(comboName)) {
      setAvisoTexto('Você não pode escolher um combo se já adicionou acompanhamentos.');
      setAvisoModalVisible(true);
      return;
    }

    setAcompanhamentos((prevAcompanhamentos) => {
      if (prevAcompanhamentos.includes(comboName)) {
        return prevAcompanhamentos.filter(
          (combo) => combo !== comboName
        );
      } else {
        const outrosCombos = combosData.map(c => c.name).filter(c => c !== comboName);
        const novosAcompanhamentos = prevAcompanhamentos.filter(acomp => !outrosCombos.includes(acomp));
        return [...novosAcompanhamentos, comboName];
      }
    });
  };

  const showQuemSomos = () => { setModalVisible('quemSomos'); };
  const showContato = () => { setModalVisible('contato'); };
  const showLocalizacao = () => { setModalVisible('localizacao'); };

  const closeModal = () => { setModalVisible(null); };
  
  const closeAvisoModal = () => {
    setAvisoModalVisible(false);
    setAvisoTexto('');
  };

  const acompanhamentoSelecionado = (item) => acompanhamentos.includes(item);
  const comboSelecionado = (item) => acompanhamentos.includes(item.name);
  
  const handleAddToCart = () => {
    if (!copoSelecionado && !temAcompanhamentoSelecionado && !temComboSelecionado) {
      Alert.alert('Aviso', 'Por favor, selecione um tamanho de açaí ou um combo/acompanhamento antes de adicionar ao carrinho.');
      return;
    }
    
    let price = 0;
    let orderDetails = { toppings: [] };

    if (copoSelecionado) {
      price += cupPrices[copoSelecionado] || 0;
      orderDetails.cupSize = copoSelecionado;
      acompanhamentos.forEach(item => {
        if (allToppingsData.includes(item)) {
          orderDetails.toppings.push(item);
        }
      });
    } else {
      const selectedCombo = combosData.find(combo => combo.name === acompanhamentos[0]);
      if (selectedCombo) {
        price = 15.00; 
        orderDetails.comboName = selectedCombo.name;
      }
    }
    
    orderDetails.price = price;

    setCartItems(prevItems => [...prevItems, orderDetails]);

    setCopoSelecionado('');
    setAcompanhamentos([]);
    
    Alert.alert('Sucesso!', 'Item adicionado ao carrinho.');
  };
  
  // Novo Componente de Item de Tamanho de Copo
  const CupSizeButton = ({ size, price, isSelected, onPress }) => (
    <TouchableOpacity
      style={[
        styles.cupButton,
        isSelected ? styles.cupButtonSelected : styles.cupButtonUnselected
      ]}
      onPress={onPress}
    >
      <Text style={isSelected ? styles.cupTextSelected : styles.cupTextUnselected}>{size}</Text>
      <Text style={isSelected ? styles.cupPriceSelected : styles.cupPriceUnselected}>R$ {price.toFixed(2).replace('.', ',')}</Text>
    </TouchableOpacity>
  );

  // Novo Componente de Item de Checkbox Moderno
  const ModernCheckboxItem = ({ item, isSelected, onPress, isDisabled, description }) => (
    <TouchableOpacity 
        style={[
            styles.modernCheckboxRow, 
            isSelected ? styles.checkboxSelected : styles.checkboxUnselected
        ]}
        onPress={onPress}
        disabled={isDisabled}
    >
        <Checkbox.Android 
            status={isSelected ? 'checked' : 'unchecked'}
            color="white" 
            uncheckedColor={isSelected ? 'white' : '#9370DB'} 
        />
        <View style={styles.checkboxTextContainer}>
            <Text style={styles.modernCheckboxText}>{item}</Text>
            {description && <Text style={styles.modernDescriptionText}>{description}</Text>}
        </View>
        
    </TouchableOpacity>
  );

  return (
    <MenuProvider>
      <ScrollView style={styles.scrollView}>
        
        {/* Cabeçalho */}
        <View style={styles.headerBackground}>
          <View style={styles.logoView}>
            <Image source={logo} style={styles.logo} />
            <View style={styles.headerTitleContainer}>
                <Text style={styles.title}>Empório do Açaí</Text>
                <Text style={styles.subtitle}>Sabor e Energia no Seu Dia</Text>
            </View>
            <View style={styles.menuContainer}>
              <Menu>
                <MenuTrigger>
                  <Ionicons name="menu" size={32} color="white" />
                </MenuTrigger>
                <MenuOptions customStyles={{ optionsContainer: styles.menuOptionsContainer }}>
                  <MenuOption onSelect={showQuemSomos}>
                    <Text style={styles.menuOptionText}>Quem somos?</Text>
                  </MenuOption>
                  <MenuOption onSelect={showContato}>
                    <Text style={styles.menuOptionText}>Contato</Text>
                  </MenuOption>
                  <MenuOption onSelect={showLocalizacao}>
                    <Text style={styles.menuOptionText}>Localização</Text>
                  </MenuOption>
                </MenuOptions>
              </Menu>
            </View>
          </View>
        </View>
        {/* Fim do Cabeçalho */}

        {/* Carrossel */}
        <FlatList
          ref={flatListRef}
          data={carouselData}
          renderItem={carouselItem}
          keyExtractor={(item) => item.id.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          snapToInterval={ITEM_WIDTH + 20} 
          decelerationRate="fast"
          onScroll={handleScroll}
          scrollEventThrottle={16}
          contentContainerStyle={{ paddingHorizontal: 16, marginTop: 25 }}
        />
        <Pagination />

        {/* Seção do Cardápio */}
        <View style={styles.cardapioHeader}>
            <Text style={styles.cardapioTitle}>MONTE SEU AÇAÍ</Text>
            {/* Ajuste de cor do subtítulo para branco no fundo roxo */}
            <Text style={[styles.cardapioSubtitle, {color: 'white'}]}>Escolha seu copo e acompanhamentos (Grátis!)</Text>
        </View>

        {/* Seleção de Copos (Buttons) */}
        {/* Ajuste de cor do título da seção para branco no fundo roxo */}
        <Text style={[styles.sectionTitle, {color: 'white'}]}>1. Escolha o tamanho:</Text>
        <View style={styles.cupSelectionContainer}>
            {Object.keys(cupPrices).map((size) => (
                <CupSizeButton
                    key={size}
                    size={size}
                    price={cupPrices[size]}
                    isSelected={copoSelecionado === size}
                    onPress={() => setCopoSelecionado(size)}
                />
            ))}
        </View>

        {/* Acompanhamentos */}
        {/* Ajuste de cor do título da seção para branco no fundo roxo */}
        <Text style={[styles.sectionTitle, { marginTop: 30, color: 'white' }]}>2. Cremes & Extras (Grátis):</Text>
        <View style={styles.toppingsContainer}>
          {creamToppingsData.map((item, index) => (
            <ModernCheckboxItem
                key={index}
                item={item}
                isSelected={acompanhamentoSelecionado(item)}
                onPress={() => adicionarOuRemoverAcompanhamentos(item)}
                isDisabled={temComboSelecionado && !acompanhamentoSelecionado(item)}
            />
          ))}
        </View>
        
        {/* Ajuste de cor do título da seção para branco no fundo roxo */}
        <Text style={[styles.sectionTitle, { marginTop: 20, color: 'white' }]}>3. Guia das Frutas Frescas (Grátis):</Text>
        <View style={styles.toppingsContainer}>
          {fruitToppingsData.map((item, index) => (
            <ModernCheckboxItem
                key={index}
                item={item}
                isSelected={acompanhamentoSelecionado(item)}
                onPress={() => adicionarOuRemoverAcompanhamentos(item)}
                isDisabled={temComboSelecionado && !acompanhamentoSelecionado(item)}
            />
          ))}
        </View>


        {/* Combos */}
        {/* Ajuste de cor do título da seção para branco no fundo roxo */}
        <Text style={[styles.sectionTitle, { marginTop: 30, color: 'white' }]}>
          Ou escolha um Combo Especial (R$ 15,00)
        </Text>
        <View style={styles.toppingsContainer}>
          {combosData.map((combo, index) => (
            <ModernCheckboxItem
                key={index}
                item={combo.name}
                description={combo.description}
                isSelected={comboSelecionado(combo)}
                onPress={() => adicionarOuRemoverCombos(combo.name)}
                isDisabled={temAcompanhamentoSelecionado && !comboSelecionado(combo)}
            />
          ))}
        </View>

        {/* Botões Inferiores */}
        <View style={styles.bottomButtonsContainer}>
          <TouchableOpacity onPress={() => navigation.navigate('Cart')} style={styles.cartButton}>
            <Ionicons name="cart" size={32} color="white" />
            {cartItems.length > 0 && (
              <View style={styles.cartBadge}>
                <Text style={styles.cartCountText}>{cartItems.length}</Text>
              </View>
            )}
          </TouchableOpacity>

          <TouchableOpacity style={styles.mainButton} onPress={handleAddToCart}>
            <Text style={styles.mainButtonText}>Adicionar ao Carrinho</Text>
          </TouchableOpacity>
        </View>

        <Footer />
      </ScrollView>

      {/* Modais */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={!!modalVisible}
        onRequestClose={closeModal}
      >
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <Text style={styles.modalTitle}>
              {modalVisible === 'quemSomos' && "Quem Somos?"}
              {modalVisible === 'contato' && "Contato"}
              {modalVisible === 'localizacao' && "Nossa Localização"} 
            </Text>
            
            {modalVisible === 'localizacao' && (
              <View style={styles.mapContainer}>
                <Image
                  source={STATIC_MAP_IMAGE}
                  style={styles.mapStyle}
                  resizeMode="cover"
                />
              </View>
            )}
            
            <Text style={styles.modalText}>
              {modalVisible === 'quemSomos' &&
                "Somos apaixonados por açaí e por oferecer momentos de sabor e energia no seu dia. Trabalhamos com produtos de qualidade, sempre fresquinhos, para garantir uma experiência deliciosa e saudável. Nosso compromisso é unir praticidade, carinho e aquele gostinho especial que só o bom açaí tem."}
              {modalVisible === 'contato' && "Whatsapp: (44) 99854-7452"}
            </Text>
            
            {modalVisible === 'localizacao' && (
                <Text style={styles.modalTextSmall}>Endereço: Avenida Tupãssi, 123 - Centro</Text> 
            )}

            <TouchableOpacity style={styles.modalButton} onPress={closeModal}>
              <Text style={styles.modalButtonText}>Fechar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal
        animationType="fade"
        transparent={true}
        visible={avisoModalVisible}
        onRequestClose={closeAvisoModal}
      >
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <Text style={styles.modalTitle}>Aviso</Text>
            <Text style={styles.modalText}>{avisoTexto}</Text>
            <TouchableOpacity style={styles.modalButton} onPress={closeAvisoModal}>
              <Text style={styles.modalButtonText}>Ok</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </MenuProvider>
  );
}

// --- Estilos Modernizados (Roxo e Branco) ---
const styles = StyleSheet.create({
  // Paleta de Cores: #9216A8 (Roxo Principal), #7A008C (Roxo Escuro), #9370DB (Roxo Claro), White (Branco)
  
  scrollView: {
    flex: 1,
    // ⭐️ AJUSTE PRINCIPAL: Fundo Roxo
    backgroundColor: '#9216A8', 
  },
  
  // CABEÇALHO (Mantido para manter a cor principal)
  headerBackground: {
    backgroundColor: '#7A008C', // Roxo Escuro
    paddingTop: 45, 
    paddingHorizontal: 16,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    shadowColor: '#5a006a',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 15,
    marginBottom: 15,
  },
  logoView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  logo: {
    width: 65, 
    height: 65,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: 'white',
  },
  headerTitleContainer: {
    flex: 1, 
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '900',
    color: 'white',
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 16,
    color: 'white', 
    marginTop: 2,
    fontWeight: '600',
  },
  menuContainer: {
    justifyContent: 'center',
    alignItems: 'flex-end',
    width: 65,
  },
  menuOptionsContainer: {
    borderRadius: 10,
    marginTop: 35,
    backgroundColor: 'white',
    elevation: 5,
    shadowColor: '#000',
  },
  menuOptionText: {
    padding: 12,
    fontSize: 16,
    color: '#7A008C',
  },

  // CARROSSEL (Fundo Branco para contraste no fundo roxo)
  carouselCard: {
    width: ITEM_WIDTH,
    height: ITEM_HEIGHT,
    backgroundColor: 'white',
    marginHorizontal: 10, 
    padding: 15,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#7A008C', 
    shadowOffset: { width: 5, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 8,
    borderWidth: 1,
    borderColor: 'rgba(147, 112, 219, 0.2)',
  },
  carouselTitle: {
    fontWeight: 'bold',
    fontSize: 24,
    color: '#7A008C',
    marginBottom: 8,
  },
  carouselImage: {
    width: '100%',
    height: '70%',
    resizeMode: 'cover',
    borderRadius: 18,
  },
  carouselDescription: {
    fontSize: 16,
    fontWeight: '500',
    color: '#555',
    textAlign: 'center',
    marginTop: 10,
  },
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 15,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginHorizontal: 4,
  },

  // TÍTULOS E SEÇÕES
  cardapioHeader: {
      marginVertical: 30,
      alignItems: 'center',
      paddingHorizontal: 16,
  },
  cardapioTitle: {
    fontSize: 32, 
    // ⭐️ Ajuste: Título em Branco no fundo Roxo
    color: 'white',
    textAlign: 'center',
    fontWeight: '900',
    letterSpacing: 1.5,
  },
  cardapioSubtitle: {
    fontSize: 16,
    // Esta cor será sobrescrita no componente para ser White
    color: '#9370DB', 
    textAlign: 'center',
    marginTop: 5,
    fontWeight: '500',
  },
  sectionTitle: {
    fontSize: 18,
    // Esta cor será sobrescrita no componente para ser White
    color: '#7A008C', 
    textAlign: 'left',
    fontWeight: '700',
    paddingHorizontal: 16,
    marginBottom: 10, 
  },

  // BOTÕES DE TAMANHO DE COPO
  cupSelectionContainer: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      paddingHorizontal: 16,
  },
  cupButton: {
      paddingVertical: 15,
      paddingHorizontal: 20,
      borderRadius: 15,
      width: '30%',
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 2,
  },
  cupButtonUnselected: {
      backgroundColor: 'white',
      borderColor: '#9370DB',
  },
  cupButtonSelected: {
      backgroundColor: '#7A008C', // Roxo mais escuro para seleção
      borderColor: 'white',
      shadowColor: '#7A008C',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.8,
      shadowRadius: 5,
      elevation: 6,
  },
  cupTextUnselected: {
      color: '#7A008C',
      fontWeight: 'bold',
      fontSize: 18,
  },
  cupTextSelected: {
      color: 'white',
      fontWeight: 'bold',
      fontSize: 18,
  },
  cupPriceUnselected: {
    color: '#9370DB',
    fontSize: 14,
    marginTop: 2,
  },
  cupPriceSelected: {
    color: 'white', 
    fontSize: 14,
    marginTop: 2,
    fontWeight: '600',
  },

  // CHECKBOXES MODERNOS (Fundo Branco para aparecer no fundo roxo)
  toppingsContainer: {
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  modernCheckboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 10,
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 1,
  },
  checkboxUnselected: {
    borderColor: '#E0E0E0',
  },
  checkboxSelected: {
    borderColor: '#9216A8',
    backgroundColor: 'rgba(147, 112, 219, 0.1)', // Roxo Claro Transparente
  },
  checkboxTextContainer: {
      marginLeft: 5,
      flexShrink: 1,
  },
  modernCheckboxText: {
    color: '#7A008C',
    fontSize: 16,
    fontWeight: '600',
  },
  modernDescriptionText: {
    color: '#9370DB',
    fontSize: 12,
    fontStyle: 'italic',
    marginTop: 2,
  },

  // BOTÕES INFERIORES
  bottomButtonsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 30,
  },
  mainButton: {
    backgroundColor: 'white', // Botão principal em Branco
    paddingVertical: 18,
    alignItems: 'center',
    borderRadius: 15,
    width: '70%',
    shadowColor: 'white', // Sombra branca para destacar no fundo roxo
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.6,
    shadowRadius: 8,
    elevation: 10,
  },
  mainButtonText: {
    color: '#7A008C',
    fontWeight: 'bold',
    fontSize: 18,
    letterSpacing: 0.5,
  },
  cartButton: {
    position: 'relative',
    marginRight: 20,
    alignItems: 'center',
    justifyContent: 'center',
    width: 60,
    height: 60,
    backgroundColor: '#7A008C', 
    borderRadius: 15,
    elevation: 5,
  },
  cartBadge: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: '#f00',
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'white',
  },
  cartCountText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },

  // MODAIS
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
  modalView: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 10,
    width: '90%', 
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#7A008C',
    marginBottom: 15,
  },
  modalText: {
    marginBottom: 15,
    textAlign: 'center',
    fontSize: 16,
    color: '#555',
  },
  modalTextSmall: {
    marginBottom: 15,
    textAlign: 'center',
    fontSize: 15,
    color: '#9370DB',
    fontWeight: '600', 
  },
  modalButton: {
    backgroundColor: '#9216A8',
    borderRadius: 12,
    padding: 12,
    elevation: 3,
  },
  modalButtonText: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 16,
  },
  mapContainer: {
    width: '100%',
    height: 250, 
    borderRadius: 15,
    overflow: 'hidden', 
    marginBottom: 15,
    borderWidth: 2,
    borderColor: '#E0E0E0',
  },
  mapStyle: {
    width: '100%',
    height: '100%',
  },
});