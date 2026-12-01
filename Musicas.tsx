
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
  StatusBar,
  TextInput,
  FlatList,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { dbService, Musica } from './data/database';

export default function Musicas({ navigation, route }: any) {
  const usuario = route.params?.usuario;
  const usuarioId = usuario?.id;

  const [musicas, setMusicas] = useState<Musica[]>([]);

  const [titulo, setTitulo] = useState('');
  const [artista, setArtista] = useState('');
  const [categoria, setCategoria] = useState('');
  const [link, setLink] = useState('');

  const [editando, setEditando] = useState<number | null>(null);

  const cores = ['#F5D5D1', '#D5E9D8', '#F3D66B', '#D5E2F4'];

  useEffect(() => {
    carregarMusicas();
  }, []);

  async function carregarMusicas() {
    if (!usuarioId) {
      Alert.alert('Atenção', 'Não foi possível identificar o usuário.');
      return;
    }

    try {
      const dados = await dbService.getMusicas(usuarioId);
      setMusicas(dados);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível carregar as músicas.');
      console.log(error);
    }
  }

  function limparCampos() {
    setTitulo('');
    setArtista('');
    setCategoria('');
    setLink('');
    setEditando(null);
  }

  async function salvarMusica() {
    if (!usuarioId) {
      Alert.alert('Erro', 'Usuário não identificado.');
      return;
    }

    if (
      !titulo.trim() ||
      !artista.trim() ||
      !categoria.trim() ||
      !link.trim()
    ) {
      Alert.alert('Atenção', 'Preencha todos os campos.');
      return;
    }

    try {
      if (editando !== null) {
        await dbService.updateMusica(
          editando,
          titulo.trim(),
          artista.trim(),
          categoria.trim(),
          link.trim(),
          usuarioId
        );

        Alert.alert('Sucesso', 'Música atualizada!');
      } else {
        await dbService.createMusica(
          titulo.trim(),
          artista.trim(),
          categoria.trim(),
          link.trim(),
          usuarioId
        );

        Alert.alert('Sucesso', 'Música adicionada à sua playlist!');
      }

      limparCampos();
      carregarMusicas();
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível salvar a música.');
      console.log(error);
    }
  }

  function editarMusica(musica: Musica) {
    setTitulo(musica.titulo);
    setArtista(musica.artista);
    setCategoria(musica.categoria);
    setLink(musica.link);
    setEditando(musica.id);
  }

  function excluirMusica(id: number) {
    Alert.alert(
      'Excluir música',
      'Deseja realmente excluir esta música da sua playlist?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            try {
              await dbService.deleteMusica(id, usuarioId);
              carregarMusicas();
            } catch (error) {
              Alert.alert('Erro', 'Não foi possível excluir a música.');
              console.log(error);
            }
          },
        },
      ]
    );
  }

  async function abrirMusica(url: string) {
    try {
      await Linking.openURL(url);
    } catch {
      Alert.alert('Erro', 'Não foi possível abrir o link da música.');
    }
  }

  function renderMusica({ item, index }: { item: Musica; index: number }) {
    return (
      <View style={styles.musicCard}>
        <View
          style={[
            styles.musicIcon,
            { backgroundColor: cores[index % cores.length] },
          ]}
        >
          <Ionicons name="musical-note" size={25} color="#253E68" />
        </View>

        <View style={styles.musicInfo}>
          <Text style={styles.musicTitle}>{item.titulo}</Text>
          <Text style={styles.artist}>{item.artista}</Text>
          <Text style={styles.category}>{item.categoria}</Text>
        </View>

        <View style={styles.acoes}>
          <TouchableOpacity onPress={() => abrirMusica(item.link)}>
            <Ionicons name="play-circle" size={29} color="#315FA8" />
          </TouchableOpacity>

          <TouchableOpacity onPress={() => editarMusica(item)}>
            <Ionicons name="create-outline" size={23} color="#57966D" />
          </TouchableOpacity>

          <TouchableOpacity onPress={() => excluirMusica(item.id)}>
            <Ionicons name="trash-outline" size={22} color="#E45B58" />
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  const cabecalho = (
    <>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={25} color="#253E68" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Músicas</Text>

        <Ionicons name="musical-notes" size={24} color="#315FA8" />
      </View>

      <View style={styles.banner}>
        <Text style={styles.bannerLabel}>FÉ QUE TAMBÉM SE CANTA</Text>

        <Text style={styles.bannerTitle}>
          Deixe a música tocar sua alma.
        </Text>

        <Text style={styles.bannerText}>
          Canções para acompanhar sua caminhada, sua oração e seus momentos
          de encontro com Deus.
        </Text>

        <Ionicons
          name="headset"
          size={55}
          color="#315FA8"
          style={styles.bannerIcon}
        />
      </View>

      {/* FORMULÁRIO */}
      <View style={styles.formulario}>
        <Text style={styles.formTitle}>
          {editando !== null ? 'Editar música' : 'Adicionar música'}
        </Text>

        <Text style={styles.label}>Nome da música</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite o título da música"
          placeholderTextColor="#999"
          value={titulo}
          onChangeText={setTitulo}
        />

        <Text style={styles.label}>Artista</Text>
        <TextInput
          style={styles.input}
          placeholder="Nome do cantor ou grupo"
          placeholderTextColor="#999"
          value={artista}
          onChangeText={setArtista}
        />

        <Text style={styles.label}>Categoria</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex.: Louvor, Oração, Adoração..."
          placeholderTextColor="#999"
          value={categoria}
          onChangeText={setCategoria}
        />

        <Text style={styles.label}>Link da música</Text>
        <TextInput
          style={styles.input}
          placeholder="Cole o link do YouTube"
          placeholderTextColor="#999"
          value={link}
          onChangeText={setLink}
          autoCapitalize="none"
          keyboardType="url"
        />

        <TouchableOpacity
          style={styles.botaoSalvar}
          onPress={salvarMusica}
        >
          <Ionicons
            name={editando !== null ? 'save-outline' : 'add-circle-outline'}
            size={21}
            color="#FFFFFF"
          />

          <Text style={styles.botaoSalvarTexto}>
            {editando !== null ? 'Salvar alterações' : 'Adicionar música'}
          </Text>
        </TouchableOpacity>

        {editando !== null && (
          <TouchableOpacity
            style={styles.botaoCancelar}
            onPress={limparCampos}
          >
            <Text style={styles.textoCancelar}>Cancelar edição</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* LISTA */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Sua playlist de fé</Text>
        <Text style={styles.sectionSubtitle}>
          Suas músicas cadastradas ficam salvas aqui.
        </Text>
      </View>
    </>
  );

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar barStyle="dark-content" backgroundColor="#FFFDF8" />

      <FlatList
        data={musicas}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderMusica}
        ListHeaderComponent={cabecalho}
        ListEmptyComponent={
          <View style={styles.vazio}>
            <Ionicons name="musical-notes-outline" size={42} color="#B5C3D5" />
            <Text style={styles.vazioTitulo}>Sua playlist está vazia</Text>
            <Text style={styles.vazioTexto}>
              Adicione sua primeira música e monte sua playlist de fé!
            </Text>
          </View>
        }
        ListFooterComponent={
          <View style={styles.footer}>
            <Ionicons name="heart" size={20} color="#E45B58" />
            <Text style={styles.footerText}>
              Que cada canção seja também uma oração.
            </Text>
          </View>
        }
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.lista}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFDF8',
  },

  lista: {
    paddingBottom: 15,
  },

  header: {
    paddingTop: 55,
    paddingHorizontal: 23,
    paddingBottom: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  headerTitle: {
    fontSize: 21,
    fontWeight: '800',
    color: '#253E68',
  },

  banner: {
    backgroundColor: '#F3D66B',
    margin: 17,
    borderRadius: 25,
    padding: 23,
    overflow: 'hidden',
  },

  bannerLabel: {
    color: '#66521A',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.5,
  },

  bannerTitle: {
    color: '#493C19',
    fontSize: 29,
    fontWeight: '900',
    marginTop: 17,
    maxWidth: 250,
  },

  bannerText: {
    color: '#655728',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 10,
    maxWidth: 260,
  },

  bannerIcon: {
    position: 'absolute',
    right: 18,
    bottom: 18,
    opacity: 0.65,
  },

  formulario: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 17,
    marginTop: 8,
    padding: 20,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#EEECE6',
  },

  formTitle: {
    color: '#253E68',
    fontSize: 21,
    fontWeight: '800',
    marginBottom: 18,
  },

  label: {
    color: '#344966',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 7,
  },

  input: {
    height: 49,
    borderWidth: 1,
    borderColor: '#E4E9F0',
    backgroundColor: '#FAFBFD',
    borderRadius: 12,
    paddingHorizontal: 13,
    color: '#253E68',
    fontSize: 13,
    marginBottom: 15,
  },

  botaoSalvar: {
    backgroundColor: '#315FA8',
    height: 51,
    borderRadius: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    marginTop: 5,
  },

  botaoSalvarTexto: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },

  botaoCancelar: {
    alignItems: 'center',
    padding: 12,
  },

  textoCancelar: {
    color: '#E45B58',
    fontWeight: '700',
    fontSize: 13,
  },

  section: {
    marginHorizontal: 23,
    marginTop: 27,
    marginBottom: 17,
  },

  sectionTitle: {
    color: '#253E68',
    fontSize: 23,
    fontWeight: '800',
  },

  sectionSubtitle: {
    color: '#7D8795',
    fontSize: 12,
    marginTop: 5,
  },

  musicCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 17,
    marginBottom: 12,
    borderRadius: 19,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EEECE6',
  },

  musicIcon: {
    width: 53,
    height: 53,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },

  musicInfo: {
    flex: 1,
    marginLeft: 13,
  },

  musicTitle: {
    color: '#253E68',
    fontSize: 14,
    fontWeight: '800',
  },

  artist: {
    color: '#7D8795',
    fontSize: 11,
    marginTop: 4,
  },

  category: {
    color: '#57966D',
    fontSize: 9,
    fontWeight: '800',
    marginTop: 5,
  },

  acoes: {
    alignItems: 'center',
    gap: 9,
    marginLeft: 7,
  },

  vazio: {
    alignItems: 'center',
    paddingHorizontal: 35,
    paddingVertical: 35,
  },

  vazioTitulo: {
    color: '#253E68',
    fontWeight: '800',
    fontSize: 16,
    marginTop: 12,
  },

  vazioTexto: {
    color: '#7D8795',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 7,
    lineHeight: 18,
  },

  footer: {
    alignItems: 'center',
    padding: 30,
  },

  footerText: {
    color: '#7D8795',
    fontSize: 11,
    marginTop: 9,
    fontStyle: 'italic',
  },
});
