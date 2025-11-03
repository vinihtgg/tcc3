// src/components/CustomText.js
import React from 'react';
import { Text, StyleSheet } from 'react-native';

const CustomText = (props) => {
  return (
    <Text 
      {...props} 
      style={[styles.defaultFont, props.style]} // Aplica a fonte padrão primeiro
    >
      {props.children}
    </Text>
  );
};

const styles = StyleSheet.create({
  defaultFont: {
    fontFamily: 'MyCustomFont2', // A fonte padrão
  },
});

export default CustomText;