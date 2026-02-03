import React, { useState } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, ScrollView, Dimensions } from 'react-native';

// Pega a largura da tela para calcular o grid de 3 colunas
const screenWidth = Dimensions.get('window').width;

// 1. Array de Imagens Locais(os links tavam me dando gap então usei local mesmo, como ta descrito ta no meuapp/assets)
const minhasFotos = [
  require('./assets/post1.jpg'),
  require('./assets/v-olhando-o-nada.jpg'),
  require('./assets/V-sentado.jpg'),
  require('./assets/v-de-costas.jpg')
];

export default function InstagramClone() {
  // 2. Muda o botão e contador de seguidores
  const [seguindo, setSeguindo] = useState(false);
  const [seguidores, setSeguidores] = useState(1250);

  const handleFollow = () => {
    setSeguidores(seguindo ? seguidores - 1 : seguidores + 1);
    setSeguindo(!seguindo);
  };

  return (
    <ScrollView style={styles.container}>
      
      {/* HEADER: Alinhamento Foto à Esquerda e Números à Direita */}
      <View style={styles.header}>
        <View style={styles.photoWrapper}>
          <Image 
            source={require('./assets/perfil.jpg')} 
            style={styles.profilePic} 
          />
          {/* Bolinha de notificação */}
          <View style={styles.badge} />
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statItem}><Text style={styles.statNumber}>42</Text><Text>Posts</Text></View>
          <View style={styles.statItem}><Text style={styles.statNumber}>{seguidores}</Text><Text>Seguidores</Text></View>
          <View style={styles.statItem}><Text style={styles.statNumber}>350</Text><Text>Seguindo</Text></View>
        </View>
      </View>

      {/* alinhamento bio*/}
      <View style={styles.bio}>
        <Text style={styles.name}>Seu Nome</Text>
        <Text>Desenvolvedor React Native | CachyOS 🐧</Text>
      </View>

      {/* Alternar a cor e texto via useState */}
      <TouchableOpacity 
        onPress={handleFollow}
        style={[styles.button, { backgroundColor: seguindo ? '#EFEFEF' : '#3498db' }]}
      >
        <Text style={{ color: seguindo ? '#000' : '#FFF', fontWeight: 'bold' }}>
          {seguindo ? 'Seguindo' : 'Seguir'}
        </Text>
      </TouchableOpacity>

      {/* grid de fotos: 3 colunas com quebra de linha */}
      <View style={styles.grid}>
        {minhasFotos.map((foto, index) => (
          <View key={index} style={styles.gridBox}>
            <Image source={foto} style={styles.gridImage} resizeMode="cover" />
          </View>
        ))}
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF', paddingTop: 50 },
  
  header: { 
    flexDirection: 'row', 
    paddingHorizontal: 20, 
    alignItems: 'center', 
    justifyContent: 'space-between' 
  },
  
  photoWrapper: { position: 'relative' },
  profilePic: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#EEE' },
  
  badge: { 
    position: 'absolute', 
    bottom: 2, 
    right: 2, 
    width: 20, 
    height: 20, 
    backgroundColor: '#FF0000', 
    borderRadius: 10, 
    borderWidth: 3, 
    borderColor: '#FFF' 
  },

  statsContainer: { 
    flexDirection: 'row', 
    flex: 1, 
    justifyContent: 'space-around', 
    marginLeft: 20 
  },
  
  statItem: { alignItems: 'center' },
  statNumber: { fontWeight: 'bold', fontSize: 16 },

  bio: { paddingHorizontal: 20, marginTop: 15 },
  name: { fontWeight: 'bold', fontSize: 15 },

  button: { 
    margin: 20, 
    paddingVertical: 8, 
    borderRadius: 5, 
    alignItems: 'center' 
  },

  grid: { 
    flexDirection: 'row', 
    flexWrap: 'wrap' // configuração que faz a foto ir pra baixo
  },
  
  gridBox: { 
    width: screenWidth / 3, // Ocupa 1/3 da tela 
    height: screenWidth / 3, 
    padding: 1 
  },
  
  gridImage: { width: '100%', height: '100%' }
});