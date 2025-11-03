import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking, Alert } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

export function Footer() {
  const handleOpenURL = async (url) => {
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert(`Não foi possível abrir: ${url}`);
      }
    } catch (error) {
      console.error('An error occurred', error);
      Alert.alert('Ocorreu um erro ao abrir o link.');
    }
  };

  const handleWhatsAppPress = () => {
    handleOpenURL('https://wa.me/44998547452');
  };

  const handleInstagramPress = () => {
    handleOpenURL('https://www.instagram.com/emporiodoacai414');
  };

  const handleEmailPress = () => {
    handleOpenURL('mailto:seumail@exemplo.com');
  };

  return (
    <View style={styles.footerCard}>
      <Text style={styles.footerTitle}>Nosso Contato</Text>
      <View style={styles.socialButtonsContainer}>
        <TouchableOpacity onPress={handleInstagramPress} style={styles.socialButton}>
          <FontAwesome name="instagram" size={28} color="#fff" />
          <Text style={styles.socialText}>Instagram</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={handleWhatsAppPress} style={styles.socialButton}>
          <FontAwesome name="whatsapp" size={28} color="#fff" />
          <Text style={styles.socialText}>WhatsApp</Text>
        </TouchableOpacity>
        
        <TouchableOpacity onPress={handleEmailPress} style={styles.socialButton}>
          <FontAwesome name="envelope" size={28} color="#fff" />
          <Text style={styles.socialText}>E-mail</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  footerCard: {
    backgroundColor: '#9370DB',
    paddingVertical: 20,
    paddingHorizontal: 15,
    borderRadius: 15,
    marginVertical: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  footerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 15,
  },
  socialButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  socialButton: {
    alignItems: 'center',
  },
  socialText: {
    fontSize: 14,
    color: '#fff',
    marginTop: 5,
    fontWeight: 'bold',
  },
});