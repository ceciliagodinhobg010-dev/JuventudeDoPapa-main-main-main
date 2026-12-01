
import React, { useEffect, useState } from 'react';
import {
  View,
  Image,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  TextInput,
  FlatList,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { dbService, Santo } from './data/database';

// Imagens dos quatro santos iniciais
const imagens: { [key: string]: any } = {
  'São Carlo Acutis': require('./assets/saocarloacutis.jpg'),
  'Santa Teresinha': require('./assets/santateresinha.jpeg'),
  'São Domingos Sávio': require('./assets/saodomingossavio.jpg'),
  'Santa Maria Goretti': require('./assets/santamariagoretti.jpg'),
};

const categorias = [
  'Todos',
  'Eucaristia',
  'Simplicidade',
  'Alegria',
  'Perdão',
];

const cores: { [key: string]: [string, string] } = {
  'São Carlo Acutis': ['#477DE0', '#254B9D'],
  'Santa Teresinha': ['#E98280', '#D94D5A'],
  'São Domingos Sávio': ['#F2CC62', '#E6A52E'],
  'Santa Maria Goretti': ['#70B98B', '#398B68'],
};

export default function Santos({ navigation, route }: any) {
  // Identificação do usuário conectado
  const usuarioId = Number(
    route?.params?.usuarioId ?? route?.params?.usuario?.id
  );

  const [santos, setSantos] = useState<Santo[]>([]);
  const [selecionado, setSelecionado] = useState<Santo | null>(null);

  const [busca, setBusca] = useState('');
  const [categoria, setCategoria] = useState('Todos');

  const [formulario, setFormulario] = useState(false);
  const [editando, setEditando] = useState<number | null>(null);
  const [confirmando, setConfirmando] = useState(false);
  const [mensagem, setMensagem] = useState('');

  const [nome, setNome] = useState('');
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [virtude, setVirtude] = useState('');
  const [frase, setFrase] = useState('');

  // CARREGAR SANTOS DO SQLITE

  async function carregarSantos() {
    if (!Number.isFinite(usuarioId) || usuarioId <= 0) {
      return;
    }

    try {
      const dados = await dbService.getSantos(usuarioId);

      setSantos(dados);

      if (selecionado) {
        const atualizado = dados.find(
          santo => santo.id === selecionado.id
        );

        setSelecionado(atualizado ?? dados[0] ?? null);
      } else {
        setSelecionado(dados[0] ?? null);
      }
    } catch (error) {
      setMensagem('Não foi possível carregar os santos.');
    }
  }

  useEffect(() => {
    carregarSantos();
  }, [usuarioId]);

  // LIMPAR FORMULÁRIO

  function limparFormulario() {
    setNome('');
    setTitulo('');
    setDescricao('');
    setVirtude('');
    setFrase('');
    setEditando(null);
    setFormulario(false);
    setConfirmando(false);
  }

  // ABRIR FORMULÁRIO PARA CADASTRAR

  function novoSanto() {
    limparFormulario();
    setFormulario(true);
    setMensagem('');
  }

  // ABRIR FORMULÁRIO PARA EDITAR

  function editarSanto(santo: Santo) {
    setNome(santo.nome);
    setTitulo(santo.titulo);
    setDescricao(santo.descricao);
    setVirtude(santo.virtude);
    setFrase(santo.frase);

    setEditando(santo.id);
    setFormulario(true);
    setMensagem('');
  }

  // CADASTRAR OU ATUALIZAR

  async function salvarSanto() {
    if (
      !nome.trim() ||
      !titulo.trim() ||
      !descricao.trim() ||
      !virtude.trim() ||
      !frase.trim()
    ) {
      setMensagem('Preencha todos os campos.');
      return;
    }

    if (!Number.isFinite(usuarioId) || usuarioId <= 0) {
      setMensagem('Não foi possível identificar o usuário.');
      return;
    }

    try {
      if (editando !== null) {
        await dbService.updateSanto(
          editando,
          nome.trim(),
          titulo.trim(),
          descricao.trim(),
          virtude.trim(),
          frase.trim(),
          usuarioId
        );

        setMensagem('Santo atualizado com sucesso!');
      } else {
        await dbService.createSanto(
          nome.trim(),
          titulo.trim(),
          descricao.trim(),
          virtude.trim(),
          frase.trim(),
          usuarioId
        );

        setMensagem('Santo cadastrado com sucesso!');
      }

      await carregarSantos();
      limparFormulario();
    } catch (error) {
      setMensagem('Não foi possível salvar o cadastro.');
    }
  }

  // EXCLUIR SANTO

  async function excluirSanto() {
    if (!selecionado) {
      return;
    }

    try {
      await dbService.deleteSanto(selecionado.id, usuarioId);

      setMensagem('Santo excluído com sucesso!');
      setConfirmando(false);

      await carregarSantos();
    } catch (error) {
      setMensagem('Não foi possível excluir o santo.');
    }
  }

  // PESQUISA E FILTRO

  const santosFiltrados = santos.filter(santo => {
    const correspondeBusca =
      santo.nome.toLowerCase().includes(busca.toLowerCase()) ||
      santo.virtude.toLowerCase().includes(busca.toLowerCase());

    const correspondeCategoria =
      categoria === 'Todos' || santo.virtude === categoria;

    return correspondeBusca && correspondeCategoria;
  });

  // CARTÃO DE CADA SANTO

  function renderizarSanto({ item }: { item: Santo }) {
    const ativo = selecionado?.id === item.id;

    const cor = cores[item.nome] || ['#477DE0', '#254B9D'];

    return (
      <TouchableOpacity
        style={[
          styles.saintCard,
          ativo && styles.selectedCard,
        ]}
        onPress={() => {
          setSelecionado(item);
          setConfirmando(false);
        }}
        activeOpacity={0.9}
      >
        <LinearGradient
          colors={cor}
          style={styles.cardGradient}
        >
          <View style={styles.cardTop}>
            <Ionicons name="star" size={19} color="#FFFFFF" />
            <Text style={styles.cardNumber}>
              {String(item.id).padStart(2, '0')}
            </Text>
          </View>

          <View style={styles.saintArtwork}>
            {imagens[item.nome] ? (
              <Image
                source={imagens[item.nome]}
                style={styles.saintImage}
                resizeMode="cover"
              />
            ) : (
              <View style={styles.imagePlaceholder}>
                <Ionicons
                  name="person"
                  size={55}
                  color="#FFFFFF"
                />
              </View>
            )}
          </View>

          <View>
            <Text style={styles.cardName}>{item.nome}</Text>
            <Text style={styles.cardSubtitle}>{item.titulo}</Text>
          </View>

          <View style={styles.cardBottom}>
            <Text style={styles.cardVirtue}>{item.virtude}</Text>

            <View style={styles.cardArrow}>
              <Ionicons
                name="arrow-forward"
                size={17}
                color={cor[1]}
              />
            </View>
          </View>
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#FFFFFF"
      />

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* CABEÇALHO */}

        <View style={styles.header}>
          <TouchableOpacity
            style={styles.menuButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons
              name="arrow-back"
              size={23}
              color="#477DE0"
            />
          </TouchableOpacity>

          <View style={styles.headerLogo}>
            <Ionicons
              name="cross"
              size={23}
              color="#FFFFFF"
            />
          </View>
        </View>

        {/* TÍTULO */}

        <View style={styles.introduction}>
          <Text style={styles.title}>
            Quem inspira sua caminhada?
          </Text>

          <Text style={styles.subtitle}>
            Conheça jovens e santos que fizeram da fé uma missão.
          </Text>
        </View>

        {/* PESQUISA */}

        <View style={styles.searchBox}>
          <Ionicons
            name="search"
            size={20}
            color="#9BA6B2"
          />

          <TextInput
            style={styles.searchInput}
            placeholder="Pesquisar santo ou virtude..."
            placeholderTextColor="#AAB2BC"
            value={busca}
            onChangeText={setBusca}
          />

          {busca.length > 0 && (
            <TouchableOpacity onPress={() => setBusca('')}>
              <Ionicons
                name="close-circle"
                size={19}
                color="#9BA6B2"
              />
            </TouchableOpacity>
          )}
        </View>

        {/* CATEGORIAS */}

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categories}
        >
          {categorias.map(item => {
            const ativo = categoria === item;

            return (
              <TouchableOpacity
                key={item}
                style={[
                  styles.categoryButton,
                  ativo && styles.categoryButtonActive,
                ]}
                onPress={() => setCategoria(item)}
              >
                <Text
                  style={[
                    styles.categoryText,
                    ativo && styles.categoryTextActive,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* TÍTULO DA LISTA */}

        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>
              Santos para conhecer
            </Text>

            <Text style={styles.sectionSubtitle}>
              Histórias que inspiram sua fé
            </Text>
          </View>

          <Text style={styles.counter}>
            {santosFiltrados.length} santos
          </Text>
        </View>

        {/* LISTA COM FLATLIST */}

        {santosFiltrados.length > 0 ? (
          <FlatList
            data={santosFiltrados}
            renderItem={renderizarSanto}
            keyExtractor={item => String(item.id)}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.cardsContainer}
          />
        ) : (
          <View style={styles.emptyState}>
            <Ionicons
              name="search-outline"
              size={35}
              color="#9BAFC2"
            />

            <Text style={styles.emptyTitle}>
              Nenhum santo encontrado
            </Text>

            <Text style={styles.emptyText}>
              Cadastre um santo ou altere sua pesquisa.
            </Text>
          </View>
        )}

        {/* BOTÃO CADASTRAR */}

        <TouchableOpacity
          style={styles.addButton}
          onPress={novoSanto}
        >
          <Ionicons
            name="add-circle-outline"
            size={21}
            color="#FFFFFF"
          />

          <Text style={styles.addButtonText}>
            Cadastrar santo
          </Text>
        </TouchableOpacity>

        {/* FORMULÁRIO */}

        {formulario && (
          <View style={styles.formCard}>
            <Text style={styles.formTitle}>
              {editando !== null ? 'Editar santo' : 'Novo santo'}
            </Text>

            <Text style={styles.inputLabel}>Nome</Text>
            <TextInput
              style={styles.input}
              placeholder="Nome do santo"
              value={nome}
              onChangeText={setNome}
            />

            <Text style={styles.inputLabel}>Título</Text>
            <TextInput
              style={styles.input}
              placeholder="Ex.: O jovem da Eucaristia"
              value={titulo}
              onChangeText={setTitulo}
            />

            <Text style={styles.inputLabel}>Descrição</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Escreva uma breve história..."
              value={descricao}
              onChangeText={setDescricao}
              multiline
            />

            <Text style={styles.inputLabel}>Virtude</Text>
            <TextInput
              style={styles.input}
              placeholder="Ex.: Eucaristia"
              value={virtude}
              onChangeText={setVirtude}
            />

            <Text style={styles.inputLabel}>Frase</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Escreva uma frase..."
              value={frase}
              onChangeText={setFrase}
              multiline
            />

            <TouchableOpacity
              style={styles.saveButton}
              onPress={salvarSanto}
            >
              <Text style={styles.saveButtonText}>
                {editando !== null ? 'Salvar alterações' : 'Cadastrar'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cancelButton}
              onPress={limparFormulario}
            >
              <Text style={styles.cancelButtonText}>
                Cancelar
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {/* DETALHES */}

        {selecionado && !formulario && (
          <View style={styles.detailSection}>
            <View style={styles.detailHeader}>
              <View>
                <Text style={styles.detailLabel}>
                  CONHEÇA MAIS
                </Text>

                <Text style={styles.detailTitle}>
                  {selecionado.nome}
                </Text>
              </View>

              <View style={styles.detailIcon}>
                <Ionicons
                  name="heart"
                  size={23}
                  color="#477DE0"
                />
              </View>
            </View>

            <Text style={styles.detailSubtitle}>
              {selecionado.titulo}
            </Text>

            <Text style={styles.detailDescription}>
              {selecionado.descricao}
            </Text>

            <LinearGradient
              colors={['#FFF5D9', '#FFF0C5']}
              style={styles.quoteCard}
            >
              <Ionicons
                name="sparkles"
                size={20}
                color="#D9A72F"
              />

              <Text style={styles.quoteText}>
                {selecionado.frase}
              </Text>

              <Text style={styles.quoteCaption}>
                UMA INSPIRAÇÃO PARA SUA CAMINHADA
              </Text>
            </LinearGradient>

            <View style={styles.virtueBox}>
              <Ionicons
                name="heart"
                size={19}
                color="#57966D"
              />

              <View>
                <Text style={styles.virtueLabel}>
                  VIRTUDE EM DESTAQUE
                </Text>

                <Text style={styles.virtueValue}>
                  {selecionado.virtude}
                </Text>
              </View>
            </View>

            {/* EDITAR E EXCLUIR */}

            <View style={styles.actionButtons}>
              <TouchableOpacity
                style={styles.editButton}
                onPress={() => editarSanto(selecionado)}
              >
                <Ionicons
                  name="create-outline"
                  size={18}
                  color="#FFFFFF"
                />

                <Text style={styles.actionText}>Editar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => setConfirmando(true)}
              >
                <Ionicons
                  name="trash-outline"
                  size={18}
                  color="#FFFFFF"
                />

                <Text style={styles.actionText}>Excluir</Text>
              </TouchableOpacity>
            </View>

            {/* CONFIRMAÇÃO DE EXCLUSÃO */}

            {confirmando && (
              <View style={styles.confirmBox}>
                <Text style={styles.confirmText}>
                  Deseja excluir este santo?
                </Text>

                <View style={styles.confirmButtons}>
                  <TouchableOpacity
                    style={styles.confirmYes}
                    onPress={excluirSanto}
                  >
                    <Text style={styles.confirmButtonText}>
                      Sim, excluir
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.confirmNo}
                    onPress={() => setConfirmando(false)}
                  >
                    <Text style={styles.confirmButtonText}>
                      Cancelar
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </View>
        )}

        {/* MENSAGEM */}

        {mensagem !== '' && (
          <Text style={styles.message}>
            {mensagem}
          </Text>
        )}

        {/* RODAPÉ */}

        <View style={styles.footer}>
          <View style={styles.footerColors}>
            <View style={[styles.colorLine, { backgroundColor: '#477DE0' }]} />
            <View style={[styles.colorLine, { backgroundColor: '#E45B58' }]} />
            <View style={[styles.colorLine, { backgroundColor: '#E9BD3F' }]} />
            <View style={[styles.colorLine, { backgroundColor: '#57966D' }]} />
          </View>

          <Text style={styles.footerTitle}>
            JUVENTUDE DO PAPA
          </Text>

          <Text style={styles.footerSubtitle}>
            FÉ • JUVENTUDE • MISSÃO
          </Text>
        </View>

      </ScrollView>
    </View>
  );
}

// =========================
// ESTILOS
// =========================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  header: {
    paddingTop: 53,
    paddingHorizontal: 23,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  menuButton: {
    width: 42,
    height: 42,
    justifyContent: 'center',
  },

  headerLogo: {
    width: 39,
    height: 39,
    borderRadius: 14,
    backgroundColor: '#477DE0',
    alignItems: 'center',
    justifyContent: 'center',
  },

  introduction: {
    paddingHorizontal: 23,
    marginTop: 16,
  },

  title: {
    color: '#292D35',
    fontSize: 24,
    fontWeight: '900',
  },

  subtitle: {
    color: '#929BA6',
    fontSize: 12,
    lineHeight: 18,
    marginTop: 7,
  },

  searchBox: {
    height: 47,
    marginHorizontal: 22,
    marginTop: 22,
    paddingHorizontal: 15,
    borderRadius: 17,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 5,
  },

  searchInput: {
    flex: 1,
    color: '#34445A',
    fontSize: 12,
    marginLeft: 10,
  },

  categories: {
    paddingHorizontal: 20,
    paddingTop: 25,
    paddingBottom: 12,
    gap: 9,
  },

  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#F1F4F8',
  },

  categoryButtonActive: {
    backgroundColor: '#477DE0',
  },

  categoryText: {
    color: '#89939E',
    fontSize: 11,
    fontWeight: '700',
  },

  categoryTextActive: {
    color: '#FFFFFF',
  },

  sectionHeader: {
    marginHorizontal: 23,
    marginTop: 22,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  sectionTitle: {
    color: '#292D35',
    fontSize: 17,
    fontWeight: '900',
  },

  sectionSubtitle: {
    color: '#9AA3AD',
    fontSize: 10,
    marginTop: 4,
  },

  counter: {
    color: '#477DE0',
    fontSize: 10,
    fontWeight: '800',
  },

  cardsContainer: {
    paddingHorizontal: 22,
    paddingBottom: 17,
    gap: 15,
  },

  saintCard: {
    width: 255,
    height: 365,
    borderRadius: 27,
    overflow: 'hidden',
    elevation: 5,
  },

  selectedCard: {
    borderWidth: 2,
    borderColor: '#477DE0',
  },

  cardGradient: {
    flex: 1,
    padding: 19,
    justifyContent: 'space-between',
  },

  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  cardNumber: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '900',
  },

  saintArtwork: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  saintImage: {
    width: 150,
    height: 165,
    borderRadius: 22,
    borderWidth: 4,
    borderColor: '#FFFFFF',
  },

  imagePlaceholder: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  cardName: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '900',
  },

  cardSubtitle: {
    color: '#FFFFFF',
    fontSize: 11,
    marginTop: 5,
  },

  cardBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  cardVirtue: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
  },

  cardArrow: {
    width: 34,
    height: 34,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  emptyState: {
    marginHorizontal: 22,
    marginTop: 20,
    padding: 30,
    alignItems: 'center',
    backgroundColor: '#F2F7FC',
    borderRadius: 22,
  },

  emptyTitle: {
    color: '#3155B8',
    fontSize: 15,
    fontWeight: '900',
    marginTop: 12,
  },

  emptyText: {
    color: '#89939E',
    fontSize: 11,
    textAlign: 'center',
    marginTop: 6,
  },

  addButton: {
    marginHorizontal: 22,
    marginTop: 10,
    padding: 15,
    borderRadius: 15,
    backgroundColor: '#477DE0',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
  },

  addButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },

  formCard: {
    marginHorizontal: 22,
    marginTop: 20,
    padding: 18,
    borderRadius: 22,
    backgroundColor: '#F5F8FC',
  },

  formTitle: {
    color: '#292D35',
    fontSize: 19,
    fontWeight: '900',
    marginBottom: 15,
  },

  inputLabel: {
    color: '#475569',
    fontSize: 11,
    fontWeight: '800',
    marginBottom: 6,
    marginTop: 10,
  },

  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 13,
    paddingVertical: 12,
    fontSize: 12,
    color: '#34445A',
    borderWidth: 1,
    borderColor: '#E1E8F0',
  },

  textArea: {
    minHeight: 75,
    textAlignVertical: 'top',
  },

  saveButton: {
    marginTop: 20,
    padding: 14,
    borderRadius: 13,
    backgroundColor: '#477DE0',
    alignItems: 'center',
  },

  saveButtonText: {
    color: '#FFFFFF',
    fontWeight: '900',
    fontSize: 12,
  },

  cancelButton: {
    marginTop: 10,
    padding: 12,
    alignItems: 'center',
  },

  cancelButtonText: {
    color: '#788594',
    fontWeight: '700',
    fontSize: 12,
  },

  detailSection: {
    marginHorizontal: 22,
    marginTop: 20,
    padding: 19,
    backgroundColor: '#FFFFFF',
    borderRadius: 23,
    elevation: 4,
  },

  detailHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  detailLabel: {
    color: '#57966D',
    fontSize: 8,
    fontWeight: '900',
    letterSpacing: 1.4,
  },

  detailTitle: {
    color: '#292D35',
    fontSize: 20,
    fontWeight: '900',
    marginTop: 5,
  },

  detailIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: '#EAF2FF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  detailSubtitle: {
    color: '#477DE0',
    fontSize: 12,
    fontWeight: '800',
    marginTop: 12,
  },

  detailDescription: {
    color: '#788594',
    fontSize: 11,
    lineHeight: 19,
    marginTop: 9,
  },

  quoteCard: {
    marginTop: 17,
    padding: 17,
    borderRadius: 18,
  },

  quoteText: {
    color: '#66521A',
    fontSize: 14,
    lineHeight: 21,
    fontWeight: '800',
    fontStyle: 'italic',
    marginTop: 9,
  },

  quoteCaption: {
    color: '#A78B43',
    fontSize: 8,
    fontWeight: '900',
    marginTop: 9,
  },

  virtueBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    marginTop: 17,
    padding: 13,
    backgroundColor: '#EDF6EF',
    borderRadius: 15,
  },

  virtueLabel: {
    color: '#57966D',
    fontSize: 8,
    fontWeight: '900',
  },

  virtueValue: {
    color: '#315F46',
    fontSize: 12,
    fontWeight: '900',
    marginTop: 3,
  },

  actionButtons: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 18,
  },

  editButton: {
    flex: 1,
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#477DE0',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 7,
  },

  deleteButton: {
    flex: 1,
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#D95B5B',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 7,
  },

  actionText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
  },

  confirmBox: {
    marginTop: 15,
    padding: 14,
    borderRadius: 13,
    backgroundColor: '#FFF1F1',
  },

  confirmText: {
    color: '#8D3838',
    fontSize: 12,
    fontWeight: '800',
    textAlign: 'center',
  },

  confirmButtons: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 12,
  },

  confirmYes: {
    flex: 1,
    padding: 10,
    borderRadius: 9,
    backgroundColor: '#D95B5B',
    alignItems: 'center',
  },

  confirmNo: {
    flex: 1,
    padding: 10,
    borderRadius: 9,
    backgroundColor: '#89939E',
    alignItems: 'center',
  },

  confirmButtonText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
  },

  message: {
    color: '#477DE0',
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '700',
    marginHorizontal: 22,
    marginTop: 15,
  },

  footer: {
    alignItems: 'center',
    paddingTop: 30,
    paddingBottom: 35,
  },

  footerColors: {
    flexDirection: 'row',
    gap: 5,
    marginBottom: 13,
  },

  colorLine: {
    width: 22,
    height: 4,
    borderRadius: 3,
  },

  footerTitle: {
    color: '#3155B8',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.5,
  },

  footerSubtitle: {
    color: '#89939E',
    fontSize: 8,
    letterSpacing: 1.3,
    marginTop: 6,
  },
});
