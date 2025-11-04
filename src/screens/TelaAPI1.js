import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  StyleSheet,
  Alert,
  ScrollView,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  Modal,
  FlatList,
  Linking
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import BarraPesquisa from '../components/BarraPesquisa';
import Mapa from '../components/Mapa';
import { buscarComNominatim, formatarResultado } from '../services/apisService';
import { geocodificar } from '../services/localizacaoService';
import { salvarLocalizacao } from '../services/supabaseService';

export default function TelaAPI1() {
  const [pesquisa, setPesquisa] = useState('');
  const [carregando, setCarregando] = useState(false);
  // Inicia com coordenadas padrão (São Paulo) para garantir que o mapa apareça
  const [localizacao, setLocalizacao] = useState({
    latitude: -23.5505,
    longitude: -46.6333,
    accuracy: 50
  });
  const [resultados, setResultados] = useState([]);
  const [marcadores, setMarcadores] = useState([]);
  const [resultadoSelecionado, setResultadoSelecionado] = useState(null);
  const [modalVisivel, setModalVisivel] = useState(false);

  const handlePesquisar = async (texto) => {
    if (!texto.trim()) {
      Alert.alert('Atenção', 'Digite algo para pesquisar');
      return;
    }

    setCarregando(true);
    try {
      // Busca os locais com Nominatim
      const resposta = await buscarComNominatim(texto);
      
      if (!resposta || resposta.length === 0) {
        Alert.alert('Nenhum resultado', 'Nenhum local encontrado para sua pesquisa');
        setResultados([]);
        setMarcadores([]);
        setCarregando(false);
        return;
      }

      // Define localização do mapa no primeiro resultado
      const primeiroResultado = resposta[0];
      setLocalizacao({
        latitude: primeiroResultado.latitude,
        longitude: primeiroResultado.longitude,
        accuracy: 50
      });

      // Formata os resultados
      const resultadosFormatados = resposta.map((item, index) => ({
        ...formatarResultado(item, 'nominatim'),
        id: index,
        original: item
      }));

      setResultados(resultadosFormatados);

      // Cria marcadores para o mapa (primeiros 5)
      const novosMarcadores = resposta.slice(0, 5).map((item) => ({
        latitude: item.latitude,
        longitude: item.longitude,
        titulo: item.titulo,
        descricao: item.endereco
      }));

      setMarcadores(novosMarcadores);
      setPesquisa(texto);

    } catch (erro) {
      Alert.alert('Erro', `Erro ao pesquisar: ${erro.message}`);
      setResultados([]);
      setMarcadores([]);
    } finally {
      setCarregando(false);
    }
  };

  const abrirGoogleMaps = useCallback(() => {
    if (!resultadoSelecionado) {
      Alert.alert('Atenção', 'Nenhuma localização selecionada');
      return;
    }

    const { latitude, longitude } = resultadoSelecionado;
    
    const urlGoogle = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;
    
    Linking.openURL(urlGoogle).catch(() => {
      Alert.alert('Erro', 'Não foi possível abrir o Google Maps');
    });
  }, [resultadoSelecionado]);

  const handleSalvarLocalizacao = async (resultado) => {
    try {
      setCarregando(true);
      await salvarLocalizacao(
        resultado.titulo,
        resultado.latitude,
        resultado.longitude,
        resultado.endereco
      );
      Alert.alert('Sucesso', 'Localização salva com sucesso!');
      setModalVisivel(false);
    } catch (erro) {
      Alert.alert('Erro', 'Erro ao salvar localização');
    } finally {
      setCarregando(false);
    }
  };

  const renderizarResultado = ({ item }) => (
    <TouchableOpacity
      style={styles.itemResultado}
      onPress={() => {
        setResultadoSelecionado(item);
        setModalVisivel(true);
      }}
    >
      <View style={styles.iconeContainer}>
        <MaterialIcons name="location-on" size={24} color="#007AFF" />
      </View>

      <View style={styles.conteudo}>
        <Text style={styles.nomeLocal}>{item.titulo}</Text>
        <Text style={styles.endereco} numberOfLines={1}>{item.endereco}</Text>
        <Text style={styles.cidade}>{item.cidade}{item.estado ? `, ${item.estado}` : ''}</Text>
        {item.tipo && (
          <Text style={styles.tipo}>📍 {item.tipo}</Text>
        )}
      </View>

      <MaterialIcons name="chevron-right" size={24} color="#ccc" />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <BarraPesquisa onPesquisar={handlePesquisar} carregando={carregando} />
      
      <Mapa
        localizacaoInicial={localizacao}
        marcadores={marcadores}
        altura="40%"
      />

      <View style={styles.resultadosContainer}>
        <Text style={styles.tituloResultados}>
          {resultados.length > 0 ? `${resultados.length} resultado(s)` : 'Nenhum resultado'}
        </Text>
        
        {carregando ? (
          <View style={styles.carregandoContainer}>
            <ActivityIndicator size="large" color="#007AFF" />
          </View>
        ) : resultados.length > 0 ? (
          <FlatList
            data={resultados}
            renderItem={renderizarResultado}
            keyExtractor={(item) => item.id.toString()}
            scrollEnabled={false}
          />
        ) : (
          <View style={styles.vazio}>
            <MaterialIcons name="search-off" size={40} color="#ccc" />
            <Text style={styles.textoVazio}>Pesquise um local para começar</Text>
          </View>
        )}
      </View>

      {/* Modal de detalhes */}
      <Modal
        visible={modalVisivel}
        transparent={true}
        animationType="slide"
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalConteudo}>
            <View style={styles.modalHeader}>
              <View style={styles.modalHeaderTexto}>
                <Text style={styles.fonteAPI}>🗺️ Nominatim (OpenStreetMap)</Text>
                <Text style={styles.modalTitulo}>{resultadoSelecionado?.titulo}</Text>
              </View>
              <TouchableOpacity onPress={() => setModalVisivel(false)}>
                <MaterialIcons name="close" size={24} color="#000" />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} style={styles.modalScroll}>
              <Text style={styles.modalSubtitulo}>{resultadoSelecionado?.endereco}</Text>
              
              <View style={styles.modalInfo}>
                <View style={styles.infoItem}>
                  <MaterialIcons name="location-city" size={18} color="#007AFF" />
                  <View style={styles.infoTexto}>
                    <Text style={styles.infoLabel}>Cidade</Text>
                    <Text style={styles.infoValor}>{resultadoSelecionado?.cidade}</Text>
                  </View>
                </View>

                {resultadoSelecionado?.estado && (
                  <View style={styles.infoItem}>
                    <MaterialIcons name="map" size={18} color="#007AFF" />
                    <View style={styles.infoTexto}>
                      <Text style={styles.infoLabel}>Estado</Text>
                      <Text style={styles.infoValor}>{resultadoSelecionado.estado}</Text>
                    </View>
                  </View>
                )}

                {resultadoSelecionado?.tipo && (
                  <View style={styles.infoItem}>
                    <MaterialIcons name="label" size={18} color="#007AFF" />
                    <View style={styles.infoTexto}>
                      <Text style={styles.infoLabel}>Tipo</Text>
                      <Text style={styles.infoValor}>{resultadoSelecionado.tipo}</Text>
                    </View>
                  </View>
                )}

                {resultadoSelecionado?.website && resultadoSelecionado.website !== 'Sem website' && (
                  <View style={styles.infoItem}>
                    <MaterialIcons name="language" size={18} color="#34C759" />
                    <View style={styles.infoTexto}>
                      <Text style={styles.infoLabel}>Website</Text>
                      <Text style={styles.infoValor} numberOfLines={2}>{resultadoSelecionado.website}</Text>
                    </View>
                  </View>
                )}

                {resultadoSelecionado?.telefone && resultadoSelecionado.telefone !== 'Sem telefone' && (
                  <View style={styles.infoItem}>
                    <MaterialIcons name="phone" size={18} color="#34C759" />
                    <View style={styles.infoTexto}>
                      <Text style={styles.infoLabel}>Telefone</Text>
                      <Text style={styles.infoValor}>{resultadoSelecionado.telefone}</Text>
                    </View>
                  </View>
                )}

                <View style={styles.coordenadas}>
                  <MaterialIcons name="location-on" size={16} color="#FF6B6B" />
                  <View style={styles.coordenadaTexto}>
                    <Text style={styles.coordenadaTitulo}>Coordenadas GPS</Text>
                    <Text style={styles.coordenadaValor}>
                      {resultadoSelecionado?.latitude?.toFixed(6)}, {resultadoSelecionado?.longitude?.toFixed(6)}
                    </Text>
                  </View>
                </View>
              </View>
            </ScrollView>

            <View style={styles.botoesBaixo}>
              <TouchableOpacity
                style={[styles.botaoSalvar, { flex: 1 }]}
                onPress={() => handleSalvarLocalizacao(resultadoSelecionado)}
                disabled={carregando}
              >
                {carregando ? (
                  <ActivityIndicator size="small" color="#FFF" />
                ) : (
                  <>
                    <MaterialIcons name="save" size={20} color="#FFF" />
                    <Text style={styles.textoBotao}>Salvar</Text>
                  </>
                )}
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.botaoGoogleMaps, { flex: 1 }]}
                onPress={abrirGoogleMaps}
                disabled={carregando}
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
  resultadosContainer: {
    flex: 1,
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderTopColor: '#ddd',
    padding: 10
  },
  tituloResultados: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginBottom: 10,
    marginLeft: 4
  },
  itemResultado: {
    flexDirection: 'row',
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    marginBottom: 8,
    padding: 12,
    alignItems: 'center',
    borderLeftWidth: 3,
    borderLeftColor: '#007AFF'
  },
  iconeContainer: {
    marginRight: 12
  },
  conteudo: {
    flex: 1
  },
  nomeLocal: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
    marginBottom: 4
  },
  endereco: {
    fontSize: 12,
    color: '#666',
    marginBottom: 2
  },
  cidade: {
    fontSize: 11,
    color: '#999',
    marginBottom: 4
  },
  tipo: {
    fontSize: 10,
    color: '#007AFF',
    fontWeight: '500'
  },
  carregandoContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  vazio: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  textoVazio: {
    fontSize: 14,
    color: '#999',
    marginTop: 12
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
  modalHeaderTexto: {
    flex: 1
  },
  fonteAPI: {
    fontSize: 11,
    color: '#999',
    marginBottom: 4,
    fontWeight: '500'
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
  modalInfo: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    padding: 12,
    marginBottom: 20
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
    gap: 12
  },
  infoTexto: {
    flex: 1
  },
  infoLabel: {
    fontSize: 11,
    color: '#999',
    fontWeight: '600',
    marginBottom: 2
  },
  infoValor: {
    fontSize: 13,
    color: '#333',
    fontWeight: '500'
  },
  coordenadas: {
    backgroundColor: '#FF6B6B20',
    borderRadius: 8,
    padding: 12,
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    borderLeftWidth: 3,
    borderLeftColor: '#FF6B6B'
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
  botaoSalvar: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6
  },
  botaoGoogleMaps: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#34C759',
    padding: 12,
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