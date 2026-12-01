
import React, { useEffect } from 'react';
import {
  View,
  Text,
  ImageBackground,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Speech from 'expo-speech';

export default function Inicio({ navigation }: any) {

  useEffect(() => {

Speech.speak('Esta é a Juventude do Papa!', {
  language: 'pt-BR',
  pitch: 1.4,
  rate: 1.08,
  volume: 1.0,
});

    return () => {
      Speech.stop();
    };
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#352719"
      />

      <ImageBackground
        source={require('./assets/capa.png')}
        style={styles.background}
        resizeMode="cover"
      >
        <View style={styles.overlay} />

        {/* TÍTULO */}
        <View style={styles.header}>
          <Text style={styles.title}>Juventude</Text>
          <Text style={styles.middleTitle}>do</Text>
          <Text style={styles.papa}>Papa</Text>
        </View>

        {/* CONTEÚDO INFERIOR */}
        <View style={styles.content}>

          {/* BOTÃO COMEÇAR */}
          <TouchableOpacity
            style={styles.button}
            activeOpacity={0.8}
            onPress={() => {
              Speech.stop();
              navigation.navigate('Login');
            }}
          >
            <Text style={styles.buttonText}>COMEÇAR</Text>
          </TouchableOpacity>

        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F5EC',
    padding: 5,
  },

  background: {
    flex: 1,
    borderRadius: 38,
    overflow: 'hidden',
    justifyContent: 'space-between',
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(15, 12, 8, 0.32)',
  },

  header: {
    alignItems: 'center',
    marginTop: -190,
    paddingHorizontal: 15,
  },

  title: {
    color: '#F2CC79',
    fontSize: 58,
    fontFamily: 'GreatVibes',
    textAlign: 'center',
    lineHeight: 65,
    textShadowColor: 'rgba(0,0,0,0.35)',
    textShadowOffset: { width: 1, height: 2 },
    textShadowRadius: 5,
  },

  middleTitle: {
    color: '#F2CC79',
    fontSize: 29,
    fontFamily: 'GreatVibes',
    textAlign: 'center',
    lineHeight: 27,
    marginTop: -5,
  },

  papa: {
    color: '#F2CC79',
    fontSize: 65,
    fontFamily: 'GreatVibes',
    textAlign: 'center',
    lineHeight: 65,
    marginTop: -7,
    textShadowColor: 'rgba(0,0,0,0.35)',
    textShadowOffset: { width: 1, height: 2 },
    textShadowRadius: 5,
  },

  content: {
    alignItems: 'center',
    paddingHorizontal: 25,
    paddingBottom: 110,
  },

  button: {
    width: 190,
    height: 55,
    borderRadius: 30,
    backgroundColor: '#E6BD70',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
  },

  buttonText: {
    color: '#382A17',
    fontSize: 13,
    fontWeight: 'bold',
    letterSpacing: 3,
  },
});
