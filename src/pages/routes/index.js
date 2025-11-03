import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

import { Login } from '../login/index';
import { CreateAccount } from '../CreateAccount/index';
import { Home } from '../home/index';
import { Cart } from '../marketCart/index';
import { Payment } from '../paymentMethods/index';
import { Checkout } from '../checkout/index'; 
import { OrderSuccess } from '../OrderSuccess/index';

export function AppRoutes() {
  const [cartItems, setCartItems] = useState([]);

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{ headerShown: false }}>
        
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="CreateAccount" component={CreateAccount} />
        
        <Stack.Screen name="Home">
          {props => <Home {...props} cartItems={cartItems} setCartItems={setCartItems} />}
        </Stack.Screen>
        
        <Stack.Screen
          name="Cart"
          options={{ headerShown: false }}>
          {props => <Cart {...props} cartItems={cartItems} setCartItems={setCartItems} />}
        </Stack.Screen>

        <Stack.Screen
          name="Payment"
          options={{ headerShown: false }}>
          {props => <Payment {...props} />}
        </Stack.Screen>

        <Stack.Screen
          name="Checkout"
          options={{ headerShown: false }}>
          {props => <Checkout {...props} />}
        </Stack.Screen>

        <Stack.Screen name="OrderSuccess" component={OrderSuccess} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}