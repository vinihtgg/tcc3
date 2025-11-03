import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export function Payment({ navigation, route }) {
  const { total, cartItems, setCartItems } = route.params;

  const [selectedMethod, setSelectedMethod] = useState('');
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    cardName: '',
    cardExpiry: '',
    cardCvv: '',
  });

  const formatPrice = (price) => {
    return `R$ ${price.toFixed(2).replace('.', ',')}`;
  };

  const handleContinue = () => {
    if (selectedMethod === 'Cartão de Crédito') {
      if (!cardDetails.cardNumber || !cardDetails.cardName || !cardDetails.cardExpiry || !cardDetails.cardCvv) {
        alert("Por favor, preencha todos os dados do cartão.");
        return;
      }
    }

    // AQUI: Passa a função setCartItems para a próxima tela
    navigation.navigate('Checkout', {
      cartItems: cartItems,
      total: total,
      paymentMethod: selectedMethod,
      cardDetails: selectedMethod === 'Cartão de Crédito' ? cardDetails : null,
      setCartItems: setCartItems,
    });
  };

  const renderPaymentInput = () => {
    switch (selectedMethod) {
      case 'Cartão de Crédito':
        return (
          <View style={styles.inputContainer}>
            <Text style={styles.inputTitle}>Detalhes do Cartão</Text>
            <TextInput
              style={styles.input}
              placeholder="Número do Cartão"
              keyboardType="numeric"
              maxLength={16}
              value={cardDetails.cardNumber}
              onChangeText={(text) => setCardDetails({ ...cardDetails, cardNumber: text })}
            />
            <TextInput
              style={styles.input}
              placeholder="Nome Impresso no Cartão"
              value={cardDetails.cardName}
              onChangeText={(text) => setCardDetails({ ...cardDetails, cardName: text })}
            />
            <View style={styles.inlineInputs}>
              <TextInput
                style={[styles.input, { flex: 1, marginRight: 10 }]}
                placeholder="MM/AA"
                maxLength={5}
                keyboardType="numeric"
                value={cardDetails.cardExpiry}
                onChangeText={(text) => setCardDetails({ ...cardDetails, cardExpiry: text })}
              />
              <TextInput
                style={[styles.input, { flex: 1 }]}
                placeholder="CVV"
                maxLength={3}
                keyboardType="numeric"
                value={cardDetails.cardCvv}
                onChangeText={(text) => setCardDetails({ ...cardDetails, cardCvv: text })}
              />
            </View>
          </View>
        );
      case 'Pix':
        return (
          <View style={styles.infoContainer}>
            <Ionicons name="qr-code-outline" size={60} color="#9216A8" />
            <Text style={styles.infoText}>Você receberá o QR Code e a chave Pix para pagamento no próximo passo.</Text>
          </View>
        );
      case 'Dinheiro':
      case 'Débito':
        return (
          <View style={styles.infoContainer}>
            <Ionicons name="checkmark-circle-outline" size={60} color="#4CAF50" />
            <Text style={styles.infoText}>O pagamento será realizado no momento da entrega.</Text>
          </View>
        );
      default:
        return null;
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={28} color="#9216A8" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Escolha o Pagamento</Text>
      </View>

      <View style={styles.summaryContainer}>
        <Text style={styles.summaryText}>Total do Pedido:</Text>
        <Text style={styles.totalPrice}>{formatPrice(total)}</Text>
      </View>

      <Text style={styles.paymentTitle}>Selecione a forma de pagamento:</Text>

      <TouchableOpacity
        style={[styles.paymentOption, selectedMethod === 'Cartão de Crédito' && styles.selectedOption]}
        onPress={() => setSelectedMethod("Cartão de Crédito")}>
        <Ionicons name="card-outline" size={28} color="#9216A8" />
        <Text style={styles.paymentText}>Cartão de Crédito</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.paymentOption, selectedMethod === 'Pix' && styles.selectedOption]}
        onPress={() => setSelectedMethod("Pix")}>
        <Ionicons name="qr-code-outline" size={28} color="#9216A8" />
        <Text style={styles.paymentText}>Pix</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.paymentOption, selectedMethod === 'Dinheiro' && styles.selectedOption]}
        onPress={() => setSelectedMethod("Dinheiro")}>
        <Ionicons name="cash-outline" size={28} color="#9216A8" />
        <Text style={styles.paymentText}>Dinheiro</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.paymentOption, selectedMethod === 'Débito' && styles.selectedOption]}
        onPress={() => setSelectedMethod("Débito")}>
        <Ionicons name="wallet-outline" size={28} color="#9216A8" />
        <Text style={styles.paymentText}>Débito</Text>
      </TouchableOpacity>

      {renderPaymentInput()}

      {selectedMethod !== '' && (
        <TouchableOpacity style={styles.continueButton} onPress={handleContinue}>
          <Text style={styles.continueButtonText}>Continuar</Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F7F7',
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#fff',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 1.5,
  },
  backButton: {
    paddingRight: 10,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 10,
  },
  summaryContainer: {
    backgroundColor: '#fff',
    borderRadius: 15,
    marginHorizontal: 20,
    marginTop: 20,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  summaryText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  totalPrice: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#9216A8',
  },
  paymentTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#666',
    marginTop: 30,
    marginBottom: 10,
    textAlign: 'center',
  },
  paymentOption: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 15,
    marginHorizontal: 20,
    marginBottom: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  selectedOption: {
    borderColor: '#9370DB',
    borderWidth: 2,
  },
  paymentText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 15,
  },
  inputContainer: {
    marginHorizontal: 20,
    marginTop: 10,
  },
  inputTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  input: {
    height: 50,
    backgroundColor: '#f1e6f5',
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 15,
    fontSize: 16,
  },
  inlineInputs: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  infoContainer: {
    alignItems: 'center',
    marginHorizontal: 20,
    marginTop: 20,
  },
  infoText: {
    textAlign: 'center',
    marginTop: 10,
    fontSize: 16,
    color: '#666',
    paddingHorizontal: 20,
  },
  continueButton: {
    backgroundColor: '#9370DB',
    padding: 18,
    borderRadius: 15,
    alignItems: 'center',
    marginHorizontal: 20,
    marginTop: 30,
  },
  continueButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});