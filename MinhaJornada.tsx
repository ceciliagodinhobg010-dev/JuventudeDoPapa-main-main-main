
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  Alert,
  StatusBar,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { dbService, Jornada } from './data/database';

export default function MinhaJornada({ navigation, route }: any) {
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [jornadas, setJornadas] = useState<Jornada[]>([]);
  const [editando, setEditando] = useState<number | null>(null);

  const usuarioId =
    route.params?.usuario?.id ?? route.params?.usuarioId;

  async function carregarJornadas() {
    if (!usuarioId) {
      setJornadas([]);
      return;
    }

    try {
      const dados = await dbService.getAll(usuarioId);
      setJornadas(dados);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível carregar suas experiências.');
    }
  }

  useEffect(() => {
    carregarJornadas();
  }, [usuarioId]);

  async function salvarJornada() {
    if (!titulo.trim() || !descricao.trim()) {
      Alert.alert('Atenção', 'Preencha o título e a descrição.');
      return;
    }

    if (!usuarioId) {
      Alert.alert('Atenção', 'Não foi possível identificar o usuário conectado.');
      return;
    }

    try {
      if (editando !== null) {
        await dbService.update(
          editando,
          titulo.trim(),
          descricao.trim(),
          usuarioId
        );

        Alert.alert('Pronto!', 'Seu registro foi atualizado.');
      } else {
        await dbService.create(
          titulo.trim(),
          descricao.trim(),
          usuarioId
        );

        Alert.alert('Pronto!', 'Sua experiência foi registrada.');
      }

      setTitulo('');
      setDescricao('');
      setEditando(null);

      await carregarJornadas();
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível salvar seu registro.');
    }
  }

  function editarJornada(item: Jornada) {
    setTitulo(item.titulo);
    setDescricao(item.descricao);
    setEditando(item.id);
  }

  function cancelarEdicao() {
    setTitulo('');
    setDescricao('');
    setEditando(null);
  }

  function excluirJornada(id: number) {
    Alert.alert(
      'Excluir registro',
      'Deseja realmente excluir esta experiência?',
      [
        {
          text: 'Cancelar',
          style: 'cancel'
        },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            try {
              await dbService.delete(id, usuarioId);
              await carregarJornadas();
            } catch (error) {
              Alert.alert('Erro', 'Não foi possível excluir o registro.');
            }
          }
        }
      ]
    );
  }

  function renderItem({ item }: { item: Jornada }) {
    return (
      <View style={styles.recordCard}>
        <View style={styles.recordHeader}>
          <Text style={styles.recordTitle}>{item.titulo}</Text>
          <Text style={styles.recordDate}>{item.data}</Text>
        </View>

        <Text style={styles.recordDescription}>
          {item.descricao}
        </Text>

        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.editButton}
            onPress={() => editarJornada(item)}
          >
            <Ionicons name="create-outline" size={16} color="#315FA8" />
            <Text style={styles.editText}>Editar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.deleteButton}
            onPress={() => excluirJornada(item.id)}
          >
            <Ionicons name="trash-outline" size={16} color="#E45B58" />
            <Text style={styles.deleteText}>Excluir</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar barStyle="dark-content" backgroundColor="#FFFDF8" />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={25} color="#253E68" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Minha Jornada</Text>

        <Ionicons name="book" size={23} color="#315FA8" />
      </View>

      <FlatList
        data={jornadas}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        ListHeaderComponent={
          <View>
            <View style={styles.banner}>
              <Text style={styles.bannerLabel}>
                SUA CAMINHADA COM DEUS
              </Text>

              <Text style={styles.bannerTitle}>
                Sua história também é importante.
              </Text>

              <Text style={styles.bannerText}>
                Registre aprendizados, experiências e momentos especiais
                da sua caminhada de fé.
              </Text>
            </View>

            <View style={styles.form}>
              <Text style={styles.formTitle}>
                {editando !== null ? 'Editar experiência' : 'Novo registro'}
              </Text>

              <Text style={styles.label}>Título</Text>

              <TextInput
                style={styles.input}
                placeholder="Ex.: Um momento especial"
                placeholderTextColor="#9A9DA5"
                value={titulo}
                onChangeText={setTitulo}
              />

              <Text style={styles.label}>Conte sua experiência</Text>

              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Escreva aqui seus pensamentos..."
                placeholderTextColor="#9A9DA5"
                multiline
                textAlignVertical="top"
                value={descricao}
                onChangeText={setDescricao}
              />

              <TouchableOpacity
                style={styles.saveButton}
                onPress={salvarJornada}
              >
                <Ionicons name="save-outline" size={19} color="#FFFFFF" />

                <Text style={styles.saveText}>
                  {editando !== null
                    ? 'Salvar alterações'
                    : 'Guardar experiência'}
                </Text>
              </TouchableOpacity>

              {editando !== null && (
                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={cancelarEdicao}
                >
                  <Text style={styles.cancelText}>Cancelar edição</Text>
                </TouchableOpacity>
              )}
            </View>

            <Text style={styles.listTitle}>Minhas experiências</Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="book-outline" size={38} color="#9AAAC0" />

            <Text style={styles.emptyTitle}>
              Sua jornada começa aqui!
            </Text>

            <Text style={styles.emptyText}>
              Quando você registrar uma experiência, ela aparecerá nesta lista.
            </Text>
          </View>
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFDF8'
  },

  header: {
    paddingTop: 55,
    paddingHorizontal: 23,
    paddingBottom: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#253E68'
  },

  listContent: {
    paddingBottom: 35
  },

  banner: {
    backgroundColor: '#D5E2F4',
    margin: 17,
    borderRadius: 24,
    padding: 22
  },

  bannerLabel: {
    color: '#315FA8',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1.4
  },

  bannerTitle: {
    color: '#253E68',
    fontSize: 27,
    fontWeight: '900',
    marginTop: 15
  },

  bannerText: {
    color: '#536783',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 9
  },

  form: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 17,
    padding: 19,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#EEECE6'
  },

  formTitle: {
    color: '#253E68',
    fontSize: 19,
    fontWeight: '900',
    marginBottom: 17
  },

  label: {
    color: '#536783',
    fontSize: 11,
    fontWeight: '800',
    marginBottom: 7,
    marginTop: 9
  },

  input: {
    backgroundColor: '#F6F7F8',
    borderRadius: 12,
    padding: 13,
    color: '#253E68',
    fontSize: 13
  },

  textArea: {
    height: 110
  },

  saveButton: {
    backgroundColor: '#315FA8',
    borderRadius: 14,
    padding: 14,
    marginTop: 17,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9
  },

  saveText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800'
  },

  cancelButton: {
    alignItems: 'center',
    padding: 12
  },

  cancelText: {
    color: '#E45B58',
    fontSize: 11,
    fontWeight: '800'
  },

  listTitle: {
    color: '#253E68',
    fontSize: 21,
    fontWeight: '900',
    marginHorizontal: 22,
    marginTop: 28,
    marginBottom: 14
  },

  recordCard: {
    backgroundColor: '#D5E9D8',
    marginHorizontal: 17,
    marginBottom: 12,
    padding: 17,
    borderRadius: 19
  },

  recordHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8
  },

  recordTitle: {
    color: '#28543A',
    fontSize: 15,
    fontWeight: '900',
    flex: 1
  },

  recordDate: {
    color: '#557260',
    fontSize: 9
  },

  recordDescription: {
    color: '#496653',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 12
  },

  actions: {
    flexDirection: 'row',
    gap: 18,
    marginTop: 15
  },

  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5
  },

  editText: {
    color: '#315FA8',
    fontSize: 11,
    fontWeight: '800'
  },

  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5
  },

  deleteText: {
    color: '#E45B58',
    fontSize: 11,
    fontWeight: '800'
  },

  empty: {
    alignItems: 'center',
    paddingHorizontal: 35,
    paddingVertical: 35
  },

  emptyTitle: {
    color: '#253E68',
    fontSize: 15,
    fontWeight: '800',
    marginTop: 12
  },

  emptyText: {
    color: '#7D8795',
    fontSize: 11,
    lineHeight: 17,
    textAlign: 'center',
    marginTop: 7
  }
});
