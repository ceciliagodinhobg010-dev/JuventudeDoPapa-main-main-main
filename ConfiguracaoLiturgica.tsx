
import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, StatusBar
} from 'react-native';
import { Picker } from '@react-native-picker/picker';

const tempos = [
  { nome: 'Advento' },
  { nome: 'Tempo do Natal' },
  { nome: 'Tempo da Quaresma' },
  { nome: 'Tempo Pascal' },
  { nome: 'Tempo Comum' },
];

const coresPorTempo: any = {
  Advento: [
    { nome: 'Roxo', codigo: '#754A91' },
    { nome: 'Rosa (Gaudete)', codigo: '#E7A5B5' },
  ],

  'Tempo do Natal': [
    { nome: 'Branco', codigo: '#F3EBD7' },
  ],

  'Tempo da Quaresma': [
    { nome: 'Roxo', codigo: '#754A91' },
    { nome: 'Rosa (Laetare)', codigo: '#E7A5B5' },
  ],

  'Tempo Pascal': [
    { nome: 'Branco', codigo: '#F3EBD7' },
    { nome: 'Vermelho (Pentecostes)', codigo: '#B94343' },
  ],

  'Tempo Comum': [
    { nome: 'Verde', codigo: '#43865B' },
  ],
};

export default function ConfiguracaoLiturgica({
  navigation,
  route
}: any) {
  const usuario = route?.params?.usuario;

  const [tempo, setTempo] = useState('Advento');
  const [cor, setCor] = useState('Roxo');

  const coresDisponiveis = coresPorTempo[tempo];

  function mudarTempo(novoTempo: string) {
    setTempo(novoTempo);
    setCor(coresPorTempo[novoTempo][0].nome);
  }

  const corSelecionada = coresDisponiveis.find(
    (item: any) => item.nome === cor
  ) || coresDisponiveis[0];

  function continuar() {
    navigation.replace('Principal', {
  screen: 'Inicio',
  params: {
    screen: 'Home',
    params: {
      usuario,
      tempo,
      cor: corSelecionada.nome,
      codigoCor: corSelecionada.codigo,
    },
  },
});
  }

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#FFFDF8"
      />

      <View style={styles.conteudo}>
        <Text style={styles.subtitulo}>
          JUVENTUDE DO PAPA
        </Text>

        <Text style={styles.titulo}>
          Caminhe com a Igreja
        </Text>

        <Text style={styles.descricao}>
          Escolha o tempo litúrgico e a cor que representam
          a caminhada da Igreja.
        </Text>

        <View style={styles.card}>
          <Text style={styles.label}>
            Tempo litúrgico
          </Text>

          <View style={styles.seletor}>
            <Picker
              selectedValue={tempo}
              onValueChange={mudarTempo}
            >
              {tempos.map(item => (
                <Picker.Item
                  key={item.nome}
                  label={item.nome}
                  value={item.nome}
                />
              ))}
            </Picker>
          </View>

          <Text style={styles.label}>
            Cor litúrgica
          </Text>

          <View style={styles.seletor}>
            <Picker
              selectedValue={cor}
              onValueChange={setCor}
            >
              {coresDisponiveis.map((item: any) => (
                <Picker.Item
                  key={item.nome}
                  label={item.nome}
                  value={item.nome}
                />
              ))}
            </Picker>
          </View>

          <View style={styles.corContainer}>
            <View
              style={[
                styles.amostraCor,
                { backgroundColor: corSelecionada.codigo }
              ]}
            />

            <Text style={styles.corTexto}>
              {corSelecionada.nome}
            </Text>
          </View>

          <Text style={styles.info}>
            As cores seguem o uso litúrgico da Igreja.
            O rosa é utilizado em domingos específicos
            do Advento e da Quaresma. O vermelho aparece
            em celebrações próprias, como Pentecostes.
          </Text>
        </View>

        <TouchableOpacity
          style={styles.botao}
          activeOpacity={0.85}
          onPress={continuar}
        >
          <Text style={styles.botaoTexto}>
            Continuar
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFDF8',
    justifyContent: 'center',
  },

  conteudo: {
    padding: 25,
  },

  subtitulo: {
    color: '#B99A55',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 2,
    textAlign: 'center',
  },

  titulo: {
    color: '#253E68',
    fontSize: 29,
    fontWeight: '900',
    textAlign: 'center',
    marginTop: 15,
  },

  descricao: {
    color: '#7D8795',
    fontSize: 14,
    lineHeight: 22,
    textAlign: 'center',
    marginTop: 12,
    marginBottom: 30,
  },

  card: {
    backgroundColor: '#F1F4F9',
    borderRadius: 22,
    padding: 20,
  },

  label: {
    color: '#253E68',
    fontWeight: '800',
    fontSize: 14,
    marginBottom: 10,
    marginTop: 8,
  },

  seletor: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 15,
  },

  corContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  amostraCor: {
    width: 28,
    height: 28,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#D5D5D5',
  },

  corTexto: {
    color: '#253E68',
    fontSize: 15,
    fontWeight: '700',
  },

  info: {
    color: '#8791A0',
    fontSize: 11,
    lineHeight: 17,
    marginTop: 12,
  },

  botao: {
    backgroundColor: '#315FA8',
    padding: 17,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 25,
  },

  botaoTexto: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
});
