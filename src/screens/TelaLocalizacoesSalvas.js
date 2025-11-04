import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  StyleSheet,
  Alert,
  RefreshControl,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
  Modal,
  Text,
  Linking
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import Mapa from '../components/Mapa';
import ListaLocalizacoes from '../components/ListaLocalizacoes';
import { obterLocalizacoes, deletarLocalizacao } from '../services/supabaseService';

export default function TelaLocalizacoesSalvas() {
  const [localizacoes, setLocalizacoes] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [refrescando, setRefrescando] = useState(false);
  const [localizacaoSelecionada, setLocalizacaoSelecionada] = useState(null);
  const [modalDetalhesVisivel, setModalDetalhesVisivel] = useState(false);
  const [localizacaoDetalhes, setLocalizacaoDetalhes] = useState(null);

  useFocusEffect(
    useCallback(() => {
      carregarLocalizacoes();
    }, [])
  );

  const carregarLocalizacoes = async () => {
    try {
      setCarregando(true);
      const dados = await obterLocalizacoes();
      setLocalizacoes(dados);
    } catch (erro) {
      Alert.alert('Erro', 'Erro ao carregar localizações');
      console.error(erro);
    } finally {
      setCarregando(false);
    }
  };

  const handleRefresh = async () => {
    setRefrescando(true);
    await carregarLocalizacoes();
    setRefrescando(false);
  };

  const abrirGoogleMaps = useCallback(() => {
    if (!localizacaoDetalhes) {
      Alert.alert('Atenção', 'Nenhuma localização selecionada');
      return;
    }

    const { latitude, longitude } = localizacaoDetalhes;
    
    const urlGoogle = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;
    
    Linking.openURL(urlGoogle).catch(() => {
      Alert.alert('Erro', 'Não foi possível abrir o Google Maps');
    });
  }, [localizacaoDetalhes]);

  const handleItemPressionar = (localizacao) => {
    setLocalizacaoSelecionada({
      latitude: localizacao.latitude,
      longitude: localizacao.longitude,
      accuracy: 50
    });
    setLocalizacaoDetalhes(localizacao);
    setModalDetalhesVisivel(true);
  };

  const handleDeletar = async (id) => {
    try {
      await deletarLocalizacao(id);
      setLocalizacoes(localizacoes.filter(loc => loc.id !== id));
      Alert.alert('Sucesso', 'Localização deletada com sucesso!');
    } catch (erro) {
      Alert.alert('Erro', 'Erro ao deletar localização');
      console.error(erro);
    }
  };

  if (carregando) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Mapa
        localizacaoInicial={localizacaoSelecionada}
        marcadores={localizacoes.map((loc) => ({
          latitude: loc.latitude,
          longitude: loc.longitude,
          titulo: loc.nome,
          descricao: loc.endereco
        }))}
        onMarcadorPressionar={handleItemPressionar}
        mostrarLocalizacaoAtual={true}
        altura="45%"
      />

      <View style={styles.listaContainer}>
        <ScrollView
          refreshControl={
            <RefreshControl
              refreshing={refrescando}
              onRefresh={handleRefresh}
              tintColor="#007AFF"
            />
          }
          scrollEnabled={true}
        >
          <ListaLocalizacoes
            localizacoes={localizacoes}
            onItemPressionar={handleItemPressionar}
            onDeletar={handleDeletar}
            carregando={carregando}
          />
        </ScrollView>
      </View>

      {/* Modal de detalhes */}
      <Modal
        visible={modalDetalhesVisivel}
        transparent={true}
        animationType="slide"
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalConteudo}>
            <View style={styles.modalHeader}>
              <View>
                <Text style={styles.modalTitulo}>{localizacaoDetalhes?.nome}</Text>
              </View>
              <TouchableOpacity onPress={() => setModalDetalhesVisivel(false)}>
                <MaterialIcons name="close" size={24} color="#000" />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} style={styles.modalScroll}>
              <Text style={styles.modalSubtitulo}>{localizacaoDetalhes?.endereco}</Text>
              
              <View style={styles.coordenadas}>
                <MaterialIcons name="location-on" size={16} color="#007AFF" />
                <View style={styles.coordenadaTexto}>
                  <Text style={styles.coordenadaTitulo}>Coordenadas GPS</Text>
                  <Text style={styles.coordenadaValor}>
                    {localizacaoDetalhes?.latitude?.toFixed(6)}, {localizacaoDetalhes?.longitude?.toFixed(6)}
                  </Text>
                </View>
              </View>
            </ScrollView>

            <View style={styles.botoesBaixo}>
              <TouchableOpacity
                style={[styles.botaoDeletar, { flex: 1 }]}
                onPress={() => {
                  setModalDetalhesVisivel(false);
                  handleDeletar(localizacaoDetalhes.id);
                }}
              >
                <MaterialIcons name="delete" size={20} color="#FFF" />
                <Text style={styles.textoBotao}>Deletar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.botaoGoogleMaps, { flex: 1 }]}
                onPress={abrirGoogleMaps}
              >
                <MaterialIcons name="directions" size={20} color="#FFF" />
                <Text style={styles.textoBotao}>Google Maps</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5'
  },
  listaContainer: {
    flex: 1,
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderTopColor: '#ddd'
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: '#FFF'
  },
  modalConteudo: {
    flex: 1,
    paddingTop: 12
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    gap: 12
  },
  modalTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000'
  },
  modalScroll: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16
  },
  modalSubtitulo: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20
  },
  coordenadas: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    padding: 12,
    gap: 12,
    borderLeftWidth: 3,
    borderLeftColor: '#007AFF'
  },
  coordenadaTexto: {
    flex: 1
  },
  coordenadaTitulo: {
    fontSize: 11,
    color: '#999',
    fontWeight: '600',
    marginBottom: 2
  },
  coordenadaValor: {
    fontSize: 12,
    color: '#333',
    fontWeight: '500',
    fontFamily: 'monospace'
  },
  botoesBaixo: {
    flexDirection: 'row',
    gap: 10,
    marginHorizontal: 16,
    marginBottom: 16
  },
  botaoDeletar: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#FF3B30',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6
  },
  botaoGoogleMaps: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#34C759',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6
  },
  textoBotao: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600'
  }
});