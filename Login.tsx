
import React, { useState } from 'react';

import {
  Image,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { dbService } from './data/database';

export default function Login({ navigation }: any) {
  const [modoCadastro, setModoCadastro] = useState(false);
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [carregando, setCarregando] = useState(false);

  // LOGIN
  async function entrar() {
    if (!email.trim() || !senha.trim()) {
      Alert.alert('Atenção', 'Preencha o e-mail e a senha.');
      return;
    }

    try {
      setCarregando(true);

      const usuario = await dbService.login(
        email.trim().toLowerCase(),
        senha
      );

      if (usuario) {
        navigation.replace('ConfiguracaoLiturgica', { usuario });
      } else {
        Alert.alert('Login inválido', 'E-mail ou senha incorretos.');
      }
    } catch (error) {
      console.log(error);
      Alert.alert('Erro', 'Não foi possível realizar o login.');
    } finally {
      setCarregando(false);
    }
  }

  // CADASTRO
  async function cadastrar() {
    if (!nome.trim() || !email.trim() || !senha.trim()) {
      Alert.alert('Atenção', 'Preencha todos os campos.');
      return;
    }

    if (!email.includes('@')) {
      Alert.alert('E-mail inválido', 'Informe um e-mail válido.');
      return;
    }

    if (senha.length < 6) {
      Alert.alert(
        'Senha inválida',
        'A senha deve ter pelo menos 6 caracteres.'
      );
      return;
    }

    try {
      setCarregando(true);

      await dbService.createUser(
        nome.trim(),
        email.trim().toLowerCase(),
        senha
      );

      Alert.alert(
        'Cadastro realizado!',
        'Sua conta foi criada com sucesso. Faça login para continuar.',
        [
          {
            text: 'Ir para o Login',
            onPress: () => {
              setModoCadastro(false);
              setNome('');
              setSenha('');
            },
          },
        ]
      );
    } catch (error) {
      console.log(error);

      Alert.alert(
        'Não foi possível cadastrar',
        'Este e-mail já pode estar cadastrado. Tente outro.'
      );
    } finally {
      setCarregando(false);
    }
  }

  // ALTERNAR LOGIN E CADASTRO
  function alternarModo() {
    if (carregando) return;

    setModoCadastro(!modoCadastro);
    setNome('');
    setEmail('');
    setSenha('');
    setMostrarSenha(false);
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <StatusBar
        backgroundColor="#527BB5"
        barStyle="light-content"
      />

      <LinearGradient
        colors={[
          '#527BB5',
          '#79A98B',
          '#E8D995',
          '#D98D8B',
        ]}
        locations={[0, 0.35, 0.70, 1]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradiente}
      >

        <ScrollView
          contentContainerStyle={styles.conteudo}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >

          {/* LOGO E CABEÇALHO */}
          <View style={styles.topo}>

            <View style={styles.logo}>
              <Image
                source={require('./assets/logo.png')}
                style={styles.imagemLogo}
                resizeMode="cover"
              />
            </View>

            <Text style={styles.titulo}>
              Juventude do Papa
            </Text>

            <Text style={styles.subtitulo}>
              Uma juventude que caminha com Cristo.
            </Text>

          </View>

          {/* CARTÃO */}
          <View style={styles.formulario}>

            <Text style={styles.tituloCard}>
              {modoCadastro ? 'Crie sua conta' : 'Bem-vindo!'}
            </Text>

            <Text style={styles.descricao}>
              {modoCadastro
                ? 'Faça parte dessa caminhada de fé.'
                : 'Entre e continue sua caminhada de fé.'}
            </Text>

            {/* NOME */}
            {modoCadastro && (
              <View style={styles.campo}>

                <Text style={styles.label}>NOME</Text>

                <View style={styles.inputContainer}>

                  <Ionicons
                    name="person-outline"
                    size={19}
                    color="#8293A6"
                  />

                  <TextInput
                    style={styles.input}
                    placeholder="Seu nome"
                    placeholderTextColor="#A0AAB5"
                    value={nome}
                    onChangeText={setNome}
                    autoCapitalize="words"
                  />

                </View>
              </View>
            )}

            {/* EMAIL */}
            <View style={styles.campo}>

              <Text style={styles.label}>E-MAIL</Text>

              <View style={styles.inputContainer}>

                <Ionicons
                  name="mail-outline"
                  size={19}
                  color="#8293A6"
                />

                <TextInput
                  style={styles.input}
                  placeholder="seuemail@email.com"
                  placeholderTextColor="#A0AAB5"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                />

              </View>
            </View>

            {/* SENHA */}
            <View style={styles.campo}>

              <Text style={styles.label}>SENHA</Text>

              <View style={styles.inputContainer}>

                <Ionicons
                  name="lock-closed-outline"
                  size={19}
                  color="#8293A6"
                />

                <TextInput
                  style={styles.input}
                  placeholder="Digite sua senha"
                  placeholderTextColor="#A0AAB5"
                  value={senha}
                  onChangeText={setSenha}
                  secureTextEntry={!mostrarSenha}
                  autoCapitalize="none"
                />

                <TouchableOpacity
                  onPress={() => setMostrarSenha(!mostrarSenha)}
                >
                  <Ionicons
                    name={
                      mostrarSenha
                        ? 'eye-off-outline'
                        : 'eye-outline'
                    }
                    size={21}
                    color="#8293A6"
                  />
                </TouchableOpacity>

              </View>
            </View>

            {/* BOTÃO */}
            <TouchableOpacity
              style={[
                styles.botao,
                carregando && styles.botaoDesabilitado,
              ]}
              onPress={modoCadastro ? cadastrar : entrar}
              disabled={carregando}
              activeOpacity={0.8}
            >

              <Text style={styles.textoBotao}>
                {carregando
                  ? 'Aguarde...'
                  : modoCadastro
                    ? 'CRIAR MINHA CONTA'
                    : 'ENTRAR'}
              </Text>

              <Ionicons
                name="arrow-forward"
                size={20}
                color="#29486C"
              />

            </TouchableOpacity>

            {/* DIVISOR */}
            <View style={styles.divisor}>

              <View style={styles.linha} />

              <Text style={styles.ou}>OU</Text>

              <View style={styles.linha} />

            </View>

            {/* ALTERNAR MODO */}
            <TouchableOpacity
              onPress={alternarModo}
              disabled={carregando}
            >

              <Text style={styles.alternativa}>
                {modoCadastro
                  ? 'Já possui uma conta? Entre aqui'
                  : 'Ainda não tem conta? Cadastre-se'}
              </Text>

            </TouchableOpacity>

          </View>

          {/* RODAPÉ */}
          <View style={styles.rodape}>

            <View style={styles.decoracaoRodape}>
              <Ionicons
                name="sunny"
                size={18}
                color="#FFFFFF"
              />
            </View>

            <Text style={styles.frase}>
              Todos para Cristo, todos com Cristo,
              {'\n'}
              todos como Cristo.
            </Text>

            <Text style={styles.credito}>
              JUVENTUDE DO PAPA • 2026
            </Text>

          </View>

        </ScrollView>

      </LinearGradient>
    </KeyboardAvoidingView>
  );
}

// ESTILOS
const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#527BB5',
  },

  gradiente: {
    flex: 1,
  },

  conteudo: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 27,
    paddingVertical: 18,
  },

  decoracaoTopo: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginBottom: 10,
  },

  topo: {
    alignItems: 'center',
    marginBottom: 24,
  },

  logo: {
    width: 110,
    height: 110,
    borderRadius: 55,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    backgroundColor: '#FFFFFF',
    elevation: 5,
    shadowColor: '#203B5A',
    shadowOpacity: 0.15,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 4,
    },
  },

  imagemLogo: {
    width: 110,
    height: 110,
    borderRadius: 55,
  },

  titulo: {
    fontSize: 27,
    fontWeight: '800',
    color: '#FFFFFF',
    textAlign: 'center',
  },

  subtitulo: {
    fontSize: 13,
    color: '#FFFFFF',
    marginTop: 7,
    textAlign: 'center',
  },

  formulario: {
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.96)',
    borderRadius: 28,
    paddingHorizontal: 25,
    paddingVertical: 27,
    elevation: 4,
    shadowColor: '#344B65',
    shadowOpacity: 0.07,
    shadowRadius: 15,
    shadowOffset: {
      width: 0,
      height: 5,
    },
  },

  tituloCard: {
    fontSize: 25,
    fontWeight: '800',
    color: '#263D5B',
    marginBottom: 6,
  },

  descricao: {
    fontSize: 13,
    color: '#929EAC',
    marginBottom: 25,
  },

  campo: {
    marginBottom: 18,
  },

  label: {
    fontSize: 11,
    fontWeight: '700',
    color: '#526D8C',
    marginBottom: 9,
    letterSpacing: 1,
  },

  inputContainer: {
    height: 52,
    backgroundColor: '#F8F9FB',
    borderWidth: 1,
    borderColor: '#EEF1F5',
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
  },

  input: {
    flex: 1,
    fontSize: 14,
    color: '#263D5B',
    height: '100%',
    marginLeft: 11,
    marginRight: 8,
  },

  botao: {
    height: 53,
    backgroundColor: '#F0DFA0',
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    elevation: 2,
    shadowColor: '#B89A35',
    shadowOpacity: 0.10,
    shadowRadius: 5,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  botaoDesabilitado: {
    opacity: 0.6,
  },

  textoBotao: {
    color: '#263D5B',
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0.4,
    marginRight: 12,
  },

  divisor: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 21,
  },

  linha: {
    flex: 1,
    height: 1,
    backgroundColor: '#EDF0F4',
  },

  ou: {
    color: '#A0AAB5',
    fontSize: 10,
    fontWeight: '700',
    marginHorizontal: 13,
  },

  alternativa: {
    textAlign: 'center',
    color: '#527BB5',
    fontSize: 13,
    fontWeight: '700',
  },

  rodape: {
    alignItems: 'center',
    marginTop: 14,
    marginBottom: 5,
  },

  decoracaoRodape: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 7,
  },

  frase: {
    color: '#FFFFFF',
    fontSize: 12,
    textAlign: 'center',
    fontStyle: 'italic',
    lineHeight: 19,
  },

  credito: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.2,
    marginTop: 10,
  },

});
