
import React from 'react';
import {
  Image,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const imagensLiturgicas: any = {
  Advento: require('./assets/tempos/advento.jpg'),
  'Tempo do Natal': require('./assets/tempos/natal.jpg'),
  'Tempo da Quaresma': require('./assets/tempos/quaresma.png'),
  'Tempo Pascal': require('./assets/tempos/pascoa.jpg'),
  'Tempo Comum': require('./assets/tempos/comum.jpeg'),
};

export default function Home({ navigation, route }: any) {
  // DADOS DO USUÁRIO
  const usuario = route?.params?.usuario;
  const primeiroNome = usuario?.nome?.split(' ')[0] || 'Jovem';

  // DADOS LITÚRGICOS
  const tempo = route?.params?.tempo || 'Tempo Comum';
  const cor = route?.params?.cor || 'Verde';
  const codigoCor = route?.params?.codigoCor || '#43865B';

  const imagemLiturgica =
    imagensLiturgicas[tempo] || imagensLiturgicas['Tempo Comum'];

  // NAVEGAÇÃO
  function abrirTela(nomeTela: string) {
    navigation.navigate(nomeTela, { usuario });
  }

  function abrirMenu() {
    const drawer = navigation.getParent();

    if (drawer) {
      drawer.openDrawer();
    }
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#C9EDFC" />

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* CABEÇALHO */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>

            <TouchableOpacity
              style={styles.menuButton}
              onPress={abrirMenu}
              activeOpacity={0.8}
            >
              <Ionicons name="menu" size={27} color="#253F70" />
            </TouchableOpacity>

            <View>
              <Text style={styles.miniTitle}>
                JUVENTUDE • FÉ • MISSÃO
              </Text>

              <Text style={styles.greeting}>
                Olá, {primeiroNome}!
              </Text>

              <Text style={styles.subtitle}>
                Que bom ter você por aqui.
              </Text>
            </View>

          </View>

        </View>

        {/* TEMPO LITÚRGICO */}
        <View style={styles.liturgicalSection}>
          <Text style={styles.liturgicalLabel}>
            CAMINHANDO COM A IGREJA
          </Text>

          <View
            style={[
              styles.liturgicalCircle,
              { borderColor: codigoCor },
            ]}
          >
            <Image
              source={imagemLiturgica}
              style={styles.liturgicalImage}
              resizeMode="cover"
            />
          </View>

          <Text style={styles.liturgicalTitle}>
            {tempo}
          </Text>

          <Text style={styles.liturgicalColorText}>
            Cor litúrgica: {cor}
          </Text>

          <Text style={styles.liturgicalColorText}>
            Tempo de fé, oração e esperança
          </Text>
        </View>

        {/* DESTAQUE PRINCIPAL */}
        <LinearGradient
          colors={['#477DE0', '#3155B8', '#253F91']}
          style={styles.hero}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.circleOne} />
          <View style={styles.circleTwo} />
          <View style={styles.circleThree} />

          <View style={styles.heroTop}>
            <View style={styles.heroBadge}>
              <Ionicons name="sparkles" size={13} color="#FFFFFF" />
              <Text style={styles.heroBadgeText}>
                UMA GERAÇÃO DE FÉ
              </Text>
            </View>

            <Ionicons name="sunny" size={27} color="#FFE17A" />
          </View>

          <Text style={styles.heroTitle}>
            Jovens,{'\n'}sejam luz!
          </Text>

          <Text style={styles.heroDescription}>
            A fé que nos move. A esperança que nos une.
            Uma juventude chamada a transformar o mundo.
          </Text>

          <View style={styles.heroBottom}>
            <TouchableOpacity
              style={styles.heroButton}
              onPress={() => abrirTela('FrasesPapa')}
            >
              <Text style={styles.heroButtonText}>
                ENCONTRE SUA INSPIRAÇÃO
              </Text>

              <Ionicons
                name="arrow-forward"
                size={16}
                color="#3155B8"
              />
            </TouchableOpacity>

            <View style={styles.heroIllustration}>
              <Ionicons name="cross" size={39} color="#FFFFFF" />

              <View style={styles.smallStar}>
                <Ionicons name="star" size={13} color="#FFE17A" />
              </View>
            </View>
          </View>
        </LinearGradient>

        {/* SEÇÃO DE ACESSOS */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionMini}>EXPLORE</Text>
            <Text style={styles.sectionTitle}>
              Seu espaço de fé
            </Text>
          </View>

          <Ionicons name="apps" size={25} color="#477DE0" />
        </View>

        {/* MÚSICAS */}
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => abrirTela('Musicas')}
        >
          <LinearGradient
            colors={['#FFFFFF', '#E7F3FF']}
            style={styles.musicCard}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={styles.musicContent}>
              <Text style={styles.cardLabel}>
                OUÇA E SINTA
              </Text>

              <Text style={styles.musicTitle}>
                A fé também tem{'\n'}trilha sonora.
              </Text>

              <Text style={styles.cardDescription}>
                Canções que inspiram e aproximam você de Deus.
              </Text>

              <View style={styles.blueButton}>
                <Text style={styles.blueButtonText}>
                  EXPLORAR MÚSICAS
                </Text>

                <Ionicons
                  name="arrow-forward"
                  size={15}
                  color="#FFFFFF"
                />
              </View>
            </View>

            <View style={styles.musicArt}>
              <View style={styles.musicArtCircle}>
                <Ionicons
                  name="musical-notes"
                  size={43}
                  color="#FFFFFF"
                />
              </View>

              <View style={styles.musicNoteOne}>
                <Ionicons
                  name="musical-note"
                  size={20}
                  color="#F5C94F"
                />
              </View>

              <View style={styles.musicNoteTwo}>
                <Ionicons
                  name="headset"
                  size={21}
                  color="#E45B58"
                />
              </View>
            </View>
          </LinearGradient>
        </TouchableOpacity>

        {/* DOIS CARTÕES */}
        <View style={styles.grid}>

          {/* FRASES DO PAPA */}
          <TouchableOpacity
            style={styles.gridCard}
            activeOpacity={0.9}
            onPress={() => abrirTela('FrasesPapa')}
          >
            <LinearGradient
              colors={['#F7D66C', '#F0B83E']}
              style={styles.gridIllustration}
            >
              <View style={styles.illustrationCircle}>
                <Ionicons
                  name="chatbubble-ellipses"
                  size={31}
                  color="#FFFFFF"
                />
              </View>

              <Ionicons
                name="sparkles"
                size={17}
                color="#FFFFFF"
                style={styles.gridSparkle}
              />
            </LinearGradient>

            <Text style={styles.gridTitle}>
              Palavras do Papa
            </Text>

            <Text style={styles.gridDescription}>
              Mensagens para inspirar.
            </Text>

            <View style={styles.gridArrowYellow}>
              <Ionicons
                name="arrow-forward"
                size={17}
                color="#FFFFFF"
              />
            </View>
          </TouchableOpacity>

          {/* SANTOS */}
          <TouchableOpacity
            style={styles.gridCard}
            activeOpacity={0.9}
            onPress={() => abrirTela('Santos')}
          >
            <LinearGradient
              colors={['#68B989', '#328B69']}
              style={styles.gridIllustration}
            >
              <View style={styles.illustrationCircle}>
                <Ionicons
                  name="flame"
                  size={34}
                  color="#FFFFFF"
                />
              </View>

              <Ionicons
                name="star"
                size={17}
                color="#FFE17A"
                style={styles.gridSparkle}
              />
            </LinearGradient>

            <Text style={styles.gridTitle}>
              Conheça os santos
            </Text>

            <Text style={styles.gridDescription}>
              Vidas que ensinam a amar.
            </Text>

            <View style={styles.gridArrowGreen}>
              <Ionicons
                name="arrow-forward"
                size={17}
                color="#FFFFFF"
              />
            </View>
          </TouchableOpacity>

        </View>

        {/* MINHA JORNADA */}
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => abrirTela('MinhaJornada')}
        >
          <LinearGradient
            colors={['#E96B69', '#D94D5A']}
            style={styles.journeyCard}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={styles.journeyCircle} />

            <View style={styles.journeyText}>
              <Text style={styles.journeyLabel}>
                SEU ESPAÇO PESSOAL
              </Text>

              <Text style={styles.journeyTitle}>
                Minha jornada
              </Text>

              <Text style={styles.journeyDescription}>
                Registre suas experiências, orações e momentos especiais.
              </Text>

              <View style={styles.journeyButton}>
                <Text style={styles.journeyButtonText}>
                  ESCREVER AGORA
                </Text>

                <Ionicons
                  name="arrow-forward"
                  size={15}
                  color="#D94D5A"
                />
              </View>
            </View>

            <View style={styles.journeyArt}>
              <Ionicons name="book" size={43} color="#FFFFFF" />

              <Ionicons
                name="heart"
                size={19}
                color="#FFE17A"
                style={styles.journeyHeart}
              />
            </View>
          </LinearGradient>
        </TouchableOpacity>

        {/* FRASE FINAL */}
        <View style={styles.quoteCard}>
          <Ionicons name="sunny" size={27} color="#E8B83F" />

          <Text style={styles.quote}>
            “Não tenhais medo de sonhar coisas grandes.”
          </Text>

          <Text style={styles.quoteCaption}>
            FÉ • JUVENTUDE • MISSÃO
          </Text>
        </View>

        {/* RODAPÉ */}
        <View style={styles.footer}>
          <View style={styles.footerColors}>
            <View style={[styles.colorLine, { backgroundColor: '#477DE0' }]} />
            <View style={[styles.colorLine, { backgroundColor: '#E45B58' }]} />
            <View style={[styles.colorLine, { backgroundColor: '#F0C64F' }]} />
            <View style={[styles.colorLine, { backgroundColor: '#57966D' }]} />
          </View>

          <Text style={styles.footerTitle}>
            JUVENTUDE DO PAPA
          </Text>

          <Text style={styles.footerSubtitle}>
            UMA GERAÇÃO QUE CAMINHA COM FÉ
          </Text>

          <Text style={styles.copyright}>
            © 2026 • Todos os direitos reservados
          </Text>
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#C9EDFC',
  },

  header: {
    paddingTop: 55,
    paddingHorizontal: 23,
    paddingBottom: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },

  menuButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  miniTitle: {
    color: '#477DE0',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1.5,
  },

  greeting: {
    color: '#253F70',
    fontSize: 27,
    fontWeight: '900',
    marginTop: 5,
  },

  subtitle: {
    color: '#58738D',
    fontSize: 12,
    marginTop: 3,
  },

  profile: {
    width: 48,
    height: 48,
    borderRadius: 17,
    backgroundColor: '#477DE0',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },

  /* TEMPO LITÚRGICO */

  liturgicalSection: {
    marginHorizontal: 17,
    marginTop: 5,
    marginBottom: 25,
    alignItems: 'center',
    paddingVertical: 10,
  },

  liturgicalLabel: {
    color: '#B99A55',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1.8,
    marginBottom: 17,
  },

  liturgicalCircle: {
    width: 205,
    height: 205,
    borderRadius: 110,
    borderWidth: 5,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
  },

  liturgicalImage: {
    width: '100%',
    height: '100%',
  },

  liturgicalTitle: {
    color: '#253F70',
    fontSize: 22,
    fontWeight: '900',
    textAlign: 'center',
    marginTop: 16,
  },

  liturgicalColorText: {
    color: '#71849A',
    fontSize: 11,
    marginTop: 6,
    fontWeight: '500',
  },

  /* DESTAQUE PRINCIPAL */

  hero: {
    marginHorizontal: 17,
    borderRadius: 28,
    padding: 22,
    minHeight: 290,
    overflow: 'hidden',
    elevation: 8,
    shadowColor: '#3155B8',
    shadowOpacity: 0.25,
    shadowRadius: 13,
    shadowOffset: { width: 0, height: 7 },
  },

  circleOne: {
    position: 'absolute',
    width: 210,
    height: 210,
    borderRadius: 110,
    backgroundColor: 'rgba(255,255,255,0.09)',
    right: -80,
    top: -65,
  },

  circleTwo: {
    position: 'absolute',
    width: 135,
    height: 135,
    borderRadius: 70,
    backgroundColor: 'rgba(255,255,255,0.08)',
    right: 20,
    bottom: -75,
  },

  circleThree: {
    position: 'absolute',
    width: 65,
    height: 65,
    borderRadius: 35,
    backgroundColor: 'rgba(255,225,122,0.16)',
    right: 100,
    top: 80,
  },

  heroTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  heroBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 20,
    paddingHorizontal: 11,
    paddingVertical: 7,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  heroBadgeText: {
    color: '#FFFFFF',
    fontSize: 8,
    fontWeight: '900',
    letterSpacing: 1,
  },

  heroTitle: {
    color: '#FFFFFF',
    fontSize: 39,
    lineHeight: 43,
    fontWeight: '900',
    marginTop: 24,
    letterSpacing: -1,
  },

  heroDescription: {
    color: '#E8F1FF',
    fontSize: 11,
    lineHeight: 18,
    maxWidth: 235,
    marginTop: 10,
  },

  heroBottom: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginTop: 22,
  },

  heroButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    paddingHorizontal: 14,
    paddingVertical: 11,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },

  heroButtonText: {
    color: '#3155B8',
    fontSize: 8,
    fontWeight: '900',
    letterSpacing: 0.4,
  },

  heroIllustration: {
    width: 75,
    height: 75,
    borderRadius: 27,
    backgroundColor: 'rgba(255,255,255,0.17)',
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '-9deg' }],
  },

  smallStar: {
    position: 'absolute',
    top: -8,
    right: -5,
  },

  /* SEÇÃO DE ACESSOS */

  sectionHeader: {
    marginHorizontal: 23,
    marginTop: 30,
    marginBottom: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  sectionMini: {
    color: '#477DE0',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1.5,
  },

  sectionTitle: {
    color: '#253F70',
    fontSize: 22,
    fontWeight: '900',
    marginTop: 3,
  },

  /* MÚSICAS */

  musicCard: {
    marginHorizontal: 17,
    borderRadius: 25,
    padding: 19,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
    elevation: 5,
    shadowColor: '#3155B8',
    shadowOpacity: 0.12,
    shadowRadius: 9,
    shadowOffset: { width: 0, height: 5 },
  },

  musicContent: {
    flex: 1,
    paddingRight: 5,
  },

  cardLabel: {
    color: '#477DE0',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1.2,
  },

  musicTitle: {
    color: '#253F70',
    fontSize: 21,
    lineHeight: 25,
    fontWeight: '900',
    marginTop: 10,
  },

  cardDescription: {
    color: '#6C7D91',
    fontSize: 10,
    lineHeight: 16,
    marginTop: 7,
  },

  blueButton: {
    backgroundColor: '#477DE0',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 9,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginTop: 14,
  },

  blueButtonText: {
    color: '#FFFFFF',
    fontSize: 8,
    fontWeight: '900',
  },

  musicArt: {
    width: 105,
    height: 125,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },

  musicArtCircle: {
    width: 83,
    height: 83,
    borderRadius: 29,
    backgroundColor: '#477DE0',
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '9deg' }],
  },

  musicNoteOne: {
    position: 'absolute',
    top: 6,
    right: 4,
    backgroundColor: '#FFFFFF',
    width: 34,
    height: 34,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },

  musicNoteTwo: {
    position: 'absolute',
    bottom: 5,
    left: 1,
    backgroundColor: '#FFFFFF',
    width: 37,
    height: 37,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },

  /* CARTÕES */

  grid: {
    flexDirection: 'row',
    marginHorizontal: 17,
    marginTop: 15,
    gap: 12,
  },

  gridCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 23,
    padding: 12,
    elevation: 5,
    shadowColor: '#3155B8',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },

  gridIllustration: {
    height: 105,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },

  illustrationCircle: {
    width: 61,
    height: 61,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  gridSparkle: {
    position: 'absolute',
    right: 12,
    top: 11,
  },

  gridTitle: {
    color: '#253F70',
    fontSize: 13,
    fontWeight: '900',
    marginTop: 12,
  },

  gridDescription: {
    color: '#8793A1',
    fontSize: 9,
    marginTop: 5,
    minHeight: 25,
  },

  gridArrowYellow: {
    width: 29,
    height: 29,
    borderRadius: 11,
    backgroundColor: '#E8B83F',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-end',
    marginTop: 7,
  },

  gridArrowGreen: {
    width: 29,
    height: 29,
    borderRadius: 11,
    backgroundColor: '#57966D',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-end',
    marginTop: 7,
  },

  /* MINHA JORNADA */

  journeyCard: {
    marginHorizontal: 17,
    marginTop: 15,
    borderRadius: 25,
    padding: 19,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
    elevation: 6,
    shadowColor: '#D94D5A',
    shadowOpacity: 0.2,
    shadowRadius: 9,
    shadowOffset: { width: 0, height: 5 },
  },

  journeyCircle: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    right: -70,
    top: -75,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },

  journeyText: {
    flex: 1,
    paddingRight: 8,
  },

  journeyLabel: {
    color: '#FFE5C7',
    fontSize: 8,
    fontWeight: '900',
    letterSpacing: 1.1,
  },

  journeyTitle: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: '900',
    marginTop: 7,
  },

  journeyDescription: {
    color: '#FFE9E7',
    fontSize: 10,
    lineHeight: 16,
    marginTop: 6,
    maxWidth: 220,
  },

  journeyButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingHorizontal: 13,
    paddingVertical: 10,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 14,
  },

  journeyButtonText: {
    color: '#D94D5A',
    fontSize: 8,
    fontWeight: '900',
  },

  journeyArt: {
    width: 65,
    height: 75,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.18)',
    justifyContent: 'center',
    alignItems: 'center',
    transform: [{ rotate: '8deg' }],
  },

  journeyHeart: {
    position: 'absolute',
    top: -7,
    right: -5,
  },

  /* FRASE */

  quoteCard: {
    marginHorizontal: 17,
    marginTop: 17,
    backgroundColor: '#FFFFFF',
    borderRadius: 23,
    padding: 23,
    alignItems: 'center',
    elevation: 4,
  },

  quote: {
    color: '#3155B8',
    fontSize: 17,
    fontWeight: '800',
    fontStyle: 'italic',
    textAlign: 'center',
    lineHeight: 24,
    marginTop: 11,
  },

  quoteCaption: {
    color: '#57966D',
    fontSize: 8,
    fontWeight: '900',
    letterSpacing: 1.5,
    marginTop: 12,
  },

  /* RODAPÉ */

  footer: {
    alignItems: 'center',
    paddingTop: 25,
    paddingBottom: 32,
  },

  footerColors: {
    flexDirection: 'row',
    gap: 5,
    marginBottom: 13,
  },

  colorLine: {
    width: 23,
    height: 4,
    borderRadius: 3,
  },

  footerTitle: {
    color: '#3155B8',
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1.5,
  },

  footerSubtitle: {
    color: '#6C8499',
    fontSize: 8,
    letterSpacing: 1.2,
    marginTop: 5,
  },

  copyright: {
    color: '#8499A9',
    fontSize: 8,
    marginTop: 10,
  },

});
