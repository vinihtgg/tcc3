import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export function Checkout({ navigation, route }) {
    const { cartItems, total, paymentMethod, cardDetails, setCartItems } = route.params;

    const handleCompleteOrder = () => {
        navigation.navigate('OrderSuccess', { setCartItems: setCartItems });
    };

    const formatPrice = (price) => {
        return `R$ ${price.toFixed(2).replace('.', ',')}`;
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={28} color="#9216A8" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Resumo do Pedido</Text>
            </View>

            <View style={styles.content}>
                <View style={styles.summaryBox}>
                    <Text style={styles.summaryTitle}>Itens do Carrinho</Text>
                    {cartItems.map((item, index) => (
                        <View key={index} style={styles.itemRow}>
                            <Text style={styles.itemText}>
                                {item.cupSize || item.comboName}
                                {item.toppings && item.toppings.length > 0 &&
                                    ` c/ ${item.toppings.join(', ')}`}
                            </Text>
                            <Text style={styles.itemPrice}>{formatPrice(item.price)}</Text>
                        </View>
                    ))}
                    <View style={styles.divider} />
                    <View style={styles.itemRow}>
                        <Text style={styles.totalText}>Total</Text>
                        <Text style={styles.totalPrice}>{formatPrice(total)}</Text>
                    </View>
                </View>

                <View style={styles.paymentBox}>
                    <Text style={styles.summaryTitle}>Método de Pagamento</Text>
                    <Text style={styles.paymentText}>{paymentMethod}</Text>
                    {paymentMethod === 'Cartão de Crédito' && cardDetails && (
                        <View style={styles.cardDetails}>
                            <Text>Cartão: **** **** **** {cardDetails.cardNumber.slice(-4)}</Text>
                            <Text>Nome: {cardDetails.cardName}</Text>
                        </View>
                    )}
                </View>
            </View>

            <TouchableOpacity style={styles.confirmButton} onPress={handleCompleteOrder}>
                <Text style={styles.confirmButtonText}>Confirmar e Finalizar</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F7F7F7',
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
    content: {
        padding: 20,
    },
    summaryBox: {
        backgroundColor: '#fff',
        borderRadius: 15,
        padding: 20,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 5,
    },
    paymentBox: {
        backgroundColor: '#fff',
        borderRadius: 15,
        padding: 20,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 5,
    },
    summaryTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
        color: '#333',
    },
    itemRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 5,
    },
    itemText: {
        fontSize: 16,
        color: '#666',
        flexShrink: 1,
        marginRight: 10,
    },
    itemPrice: {
        fontSize: 16,
        color: '#666',
    },
    divider: {
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
        marginVertical: 10,
    },
    totalText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    totalPrice: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#9216A8',
    },
    paymentText: {
        fontSize: 16,
        color: '#666',
        marginBottom: 10,
    },
    cardDetails: {
        marginTop: 5,
        paddingLeft: 10,
        borderLeftWidth: 2,
        borderLeftColor: '#9370DB',
    },
    confirmButton: {
        backgroundColor: '#4CAF50',
        paddingVertical: 18,
        marginHorizontal: 20,
        borderRadius: 15,
        alignItems: 'center',
        position: 'absolute',
        bottom: 20,
        left: 0,
        right: 0,
    },
    confirmButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});