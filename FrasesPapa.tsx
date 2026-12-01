
import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, StatusBar, TextInput
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const mensagensIniciais = [
  {
    tema: 'ESPERANÇA',
    texto: 'A juventude é chamada a acreditar que um mundo melhor é possível.',
    cor: '#D5E2F4',
    icone: 'sunny',
  },
  {
    tema: 'CORAGEM',
    texto: 'Não tenha medo de colocar seus talentos a serviço dos outros.',
    cor: '#F5D5D1',
    icone: 'flash',
  },
  {
    tema: 'FÉ',
    texto: 'A fé não é apenas algo que se guarda no coração: é algo que se vive.',
    cor: '#D5E9D8',
    icone: 'heart',
  },
  {
    tema: 'MISSÃO',
    texto: 'Cada jovem pode transformar o lugar onde vive por meio do amor e do serviço.',
    cor: '#F3D66B',
    icone: 'people',
  },
];

const cores = ['#D5E2F4', '#F5D5D1', '#D5E9D8', '#F3D66B'];

export default function FrasesPapa({ navigation }: any) {
  const [mensagens, setMensagens] = useState(mensagensIniciais);
  const [tema, setTema] = useState('');
  const [texto, setTexto] = useState('');
  const [mensagemErro, setMensagemErro] = useState('');

  function adicionarFrase() {
    if (tema.trim() === '' || texto.trim() === '') {
      setMensagemErro('Preencha o tema e o texto da frase.');
      return;
    }

    const novaFrase = {
      tema: tema.trim().toUpperCase(),
      texto: texto.trim(),
      cor: cores[mensagens.length % cores.length],
      icone: 'chatbubble',
    };

    setMensagens([...mensagens, novaFrase]);
    setTema('');
    setTexto('');
    setMensagemErro('');
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFDF8" />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={25} color="#253E68" />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Palavras do Papa</Text>

          <Ionicons name="chatbubble-ellipses" size={23} color="#E45B58" />
        </View>

        <View style={styles.banner}>
          <Text style={styles.bannerLabel}>
            UMA IGREJA QUE CAMINHA COM OS JOVENS
          </Text>

          <Text style={styles.bannerTitle}>
            Palavras que inspiram.
          </Text>

          <Text style={styles.bannerText}>
            Reflexões para fortalecer a fé e renovar a esperança.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Para levar no coração</Text>

        {mensagens.map((item, index) => (
          <View
            key={index}
            style={[styles.card, { backgroundColor: item.cor }]}
          >
            <View style={styles.cardTop}>
              <Text style={styles.tema}>{item.tema}</Text>

              <Ionicons
                name={item.icone as any}
                size={24}
                color="#315FA8"
              />
            </View>

            <Text style={styles.message}>{item.texto}</Text>

            <Text style={styles.number}>
              REFLEXÃO {String(index + 1).padStart(2, '0')}
            </Text>
          </View>
        ))}

        {/* FORMULÁRIO DE CADASTRO */}

        <View style={styles.formulario}>
          <Text style={styles.formTitle}>Compartilhe uma nova frase</Text>

          <Text style={styles.formDescription}>
            Acrescente uma mensagem para inspirar outros jovens.
          </Text>

          <Text style={styles.label}>Tema</Text>

          <TextInput
            style={styles.input}
            placeholder="Ex.: ESPERANÇA"
            value={tema}
            onChangeText={setTema}
            placeholderTextColor="#9AA4B2"
          />

          <Text style={styles.label}>Frase</Text>

          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Digite a mensagem..."
            value={texto}
            onChangeText={setTexto}
            multiline
            textAlignVertical="top"
            placeholderTextColor="#9AA4B2"
          />

          {mensagemErro !== '' && (
            <Text style={styles.error}>{mensagemErro}</Text>
          )}

          <TouchableOpacity
            style={styles.addButton}
            onPress={adicionarFrase}
          >
            <Ionicons name="add-circle-outline" size={21} color="#FFFFFF" />
            <Text style={styles.addButtonText}>Adicionar frase</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.note}>
          <Ionicons
            name="information-circle-outline"
            size={19}
            color="#315FA8"
          />

          <Text style={styles.noteText}>
            Estas são mensagens de reflexão elaboradas para o aplicativo,
            não transcrições de falas oficiais.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFDF8' },

  header: {
    paddingTop: 55,
    paddingHorizontal: 23,
    paddingBottom: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },

  headerTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: '#253E68'
  },

  banner: {
    backgroundColor: '#F5D5D1',
    margin: 17,
    borderRadius: 25,
    padding: 23
  },

  bannerLabel: {
    color: '#B74643',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.3
  },

  bannerTitle: {
    color: '#493B50',
    fontSize: 29,
    fontWeight: '900',
    marginTop: 17
  },

  bannerText: {
    color: '#786C75',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 9
  },

  sectionTitle: {
    color: '#253E68',
    fontSize: 21,
    fontWeight: '800',
    marginHorizontal: 23,
    marginTop: 17,
    marginBottom: 15
  },

  card: {
    marginHorizontal: 17,
    marginBottom: 13,
    borderRadius: 21,
    padding: 21
  },

  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  tema: {
    color: '#315FA8',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1.5
  },

  message: {
    color: '#253E68',
    fontSize: 19,
    fontWeight: '700',
    lineHeight: 27,
    marginTop: 20
  },

  number: {
    color: '#66758A',
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 1.2,
    marginTop: 20
  },

  formulario: {
    backgroundColor: '#F1F4F9',
    margin: 17,
    padding: 21,
    borderRadius: 21
  },

  formTitle: {
    color: '#253E68',
    fontSize: 20,
    fontWeight: '800'
  },

  formDescription: {
    color: '#7D8795',
    fontSize: 12,
    marginTop: 7,
    marginBottom: 20
  },

  label: {
    color: '#253E68',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 7,
    marginTop: 10
  },

  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 13,
    color: '#253E68',
    fontSize: 14,
    borderWidth: 1,
    borderColor: '#DCE3ED'
  },

  textArea: {
    height: 110
  },

  error: {
    color: '#C03939',
    fontSize: 12,
    marginTop: 10
  },

  addButton: {
    backgroundColor: '#315FA8',
    padding: 15,
    borderRadius: 13,
    marginTop: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8
  },

  addButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800'
  },

  note: {
    flexDirection: 'row',
    margin: 20,
    alignItems: 'flex-start',
    gap: 8
  },

  noteText: {
    flex: 1,
    color: '#7D8795',
    fontSize: 10,
    lineHeight: 16
  },
});
