
import React from 'react';
import 'react-native-gesture-handler';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { Ionicons } from '@expo/vector-icons';

import Splash from './Splash';
import Login from './Login';
import Home from './Home';
import ConfiguracaoLiturgica from './ConfiguracaoLiturgica';
import Musicas from './Musicas';
import FrasesPapa from './FrasesPapa';
import Santos from './Santos';
import MinhaJornada from './MinhaJornada';

const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();
const Tab = createBottomTabNavigator();

// MENU INFERIOR
function NavegacaoInferior() {
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#315FA8',
        tabBarInactiveTintColor: '#8996A8',

        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          height: 60 + insets.bottom,
          paddingBottom: insets.bottom + 5,
          paddingTop: 7,
          borderTopWidth: 0,
          elevation: 10,
        },

        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '700',
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          tabBarLabel: 'Início',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />

      <Tab.Screen
        name="Musicas"
        component={Musicas}
        options={{
          tabBarLabel: 'Músicas',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="musical-notes" size={size} color={color} />
          ),
        }}
      />

      <Tab.Screen
        name="Santos"
        component={Santos}
        options={{
          tabBarLabel: 'Santos',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="book" size={size} color={color} />
          ),
        }}
      />

      <Tab.Screen
        name="FrasesPapa"
        component={FrasesPapa}
        options={{
          tabBarLabel: 'Papa',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="chatbubble-ellipses" size={size} color={color} />
          ),
        }}
      />

      <Tab.Screen
        name="MinhaJornada"
        component={MinhaJornada}
        options={{
          tabBarLabel: 'Minha Jornada',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="heart" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

// MENU LATERAL
function NavegacaoLateral() {
  return (
    <Drawer.Navigator
      initialRouteName="Inicio"
      screenOptions={{
        headerShown: false,
        drawerActiveTintColor: '#315FA8',
        drawerInactiveTintColor: '#52647A',
        drawerActiveBackgroundColor: '#EAF1FC',

        drawerLabelStyle: {
          fontSize: 14,
          fontWeight: '700',
          marginLeft: 5,
        },

        drawerStyle: {
          backgroundColor: '#FFFFFF',
          width: 275,
        },
      }}
    >
      <Drawer.Screen
        name="Inicio"
        component={NavegacaoInferior}
        options={{
          title: 'Início',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={size} color={color} />
          ),
        }}
      />

      <Drawer.Screen
        name="FrasesPapa"
        component={FrasesPapa}
        options={{
          title: 'Palavras do Papa',
          drawerIcon: ({ color, size }) => (
            <Ionicons
              name="chatbubble-ellipses-outline"
              size={size}
              color={color}
            />
          ),
        }}
      />
    </Drawer.Navigator>
  );
}

// NAVEGAÇÃO PRINCIPAL
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen
          name="Splash"
          component={Splash}
        />

        <Stack.Screen
          name="Login"
          component={Login}
        />

        <Stack.Screen
          name="ConfiguracaoLiturgica"
          component={ConfiguracaoLiturgica}
        />

        <Stack.Screen
          name="Principal"
          component={NavegacaoLateral}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
