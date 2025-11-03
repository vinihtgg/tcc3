import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export function OrderSuccess({ navigation, route }) {
  const { setCartItems } = route.params;

  useEffect(() => {
    if (setCartItems) {
      setCartItems([]);
    }
  }, [setCartItems]);

  return (
    <View style={styles.container}>
      <Text style={styles.iconPlaceholder}>✓</Text>
      <Text style={styles.successMessage}>Pedido Realizado com Sucesso!</Text>
      <Text style={styles.subMessage}>Agradecemos pela sua preferência.</Text>
      
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.navigate('Home')}
      >
        <Text style={styles.backButtonText}>Voltar para o Cardápio</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
  },
  iconPlaceholder: {
    fontSize: 100,
    color: '#4CAF50',
    marginBottom: 20,
  },
  successMessage: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#4CAF50',
    marginTop: 20,
  },
  subMessage: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 40,
  },
  backButton: {
    backgroundColor: '#9216A8',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10,
  },
  backButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});