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
import { buscarComOpenCage, formatarResultado } from '../services/apisService';
import { geocodificar } from '../services/localizacaoService';
import { salvarLocalizacao } from '../services/supabaseService';

export default function TelaAPI2() {
  const [pesquisa, setPesquisa] = useState('');
  const [carregando, setCarregando] = useState(false);
  const [localizacao, setLocalizacao] = useState(null);
  const [resultados, setResultados] = useState([]);
  const [marcadores, setMarcadores] = useState([]);
  const [resultadoSelecionado, setResultadoSelecionado] = useState(null);
  const [modalVisivel, setModalVisivel] = useState(false);
  const [erroChave, setErroChave] = useState(false);

  const handlePesquisar = async (texto) => {
    if (!texto.trim()) {
      Alert.alert('Atenção', 'Digite algo para pesquisar');
      return;
    }

    setCarregando(true);
    try {
      // Busca os locais com OpenCage
      const resposta = await buscarComOpenCage(texto);
      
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
        ...formatarResultado(item, 'opencage'),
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
      if (erro.message.includes('não configurada')) {
        setErroChave(true);
        Alert.alert('⚠️ Configuração Necessária', 'A chave da OpenCage API não foi configurada.\n\nPor favor, adicione sua chave em:\nsrc/services/apisService.js\n\nObtenha uma chave grátis em:\nhttps://opencagedata.com');
      } else {
        Alert.alert('Erro', `Erro ao pesquisar: ${erro.message}`);
      }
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
        <MaterialIcons name="location-on" size={24} color="#FF6B6B" />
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

  if (erroChave) {
    return (
      <View style={styles.container}>
        <View style={styles.erroContainer}>
          <MaterialIcons name="warning" size={64} color="#FF6B6B" />
          <Text style={styles.erroTitulo}>Chave não Configurada</Text>
          <Text style={styles.erroTexto}>
            A OpenCage API precisa de uma chave para funcionar.
          </Text>
          <View style={styles.passosCodigo}>
            <Text style={styles.passoTitulo}>1. Obtenha uma chave grátis:</Text>
            <Text style={styles.passoValor}>https://opencagedata.com/users/register</Text>
            
            <Text style={styles.passoTitulo}>2. Abra o arquivo:</Text>
            <Text style={styles.passoValor}>src/services/apisService.js</Text>
            
            <Text style={styles.passoTitulo}>3. Procure por:</Text>
            <Text style={styles.codigoLinha}>const OPENCAGE_KEY = 'SUA_CHAVE_AQUI';</Text>
            
            <Text style={styles.passoTitulo}>4. Substitua por:</Text>
            <Text style={styles.codigoLinha}>const OPENCAGE_KEY = 'sua_chave_aqui';</Text>
          </View>
          
          <TouchableOpacity
            style={styles.botaoTentarNovamente}
            onPress={() => {
              setErroChave(false);
              setPesquisa('');
              setResultados([]);
            }}
          >
            <MaterialIcons name="refresh" size={20} color="#FFF" />
            <Text style={styles.textoBotao}>Tentar Novamente</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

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
            <ActivityIndicator size="large" color="#FF6B6B" />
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
                <Text style={styles.fonteAPI}>🌍 OpenCage Geocoding</Text>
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
                  <MaterialIcons name="location-city" size={18} color="#FF6B6B" />
                  <View style={styles.infoTexto}>
                    <Text style={styles.infoLabel}>Cidade</Text>
                    <Text style={styles.infoValor}>{resultadoSelecionado?.cidade}</Text>
                  </View>
                </View>

                {resultadoSelecionado?.estado && (
                  <View style={styles.infoItem}>
                    <MaterialIcons name="map" size={18} color="#FF6B6B" />
                    <View style={styles.infoTexto}>
                      <Text style={styles.infoLabel}>Estado</Text>
                      <Text style={styles.infoValor}>{resultadoSelecionado.estado}</Text>
                    </View>
                  </View>
                )}

                {resultadoSelecionado?.pais && (
                  <View style={styles.infoItem}>
                    <MaterialIcons name="public" size={18} color="#FF6B6B" />
                    <View style={styles.infoTexto}>
                      <Text style={styles.infoLabel}>País</Text>
                      <Text style={styles.infoValor}>{resultadoSelecionado.pais}</Text>
                    </View>
                  </View>
                )}

                {resultadoSelecionado?.tipo && (
                  <View style={styles.infoItem}>
                    <MaterialIcons name="label" size={18} color="#FF6B6B" />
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
  erroContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    backgroundColor: '#f5f5f5'
  },
  erroTitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 16,
    marginBottom: 8
  },
  erroTexto: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 24
  },
  passosCodigo: {
    backgroundColor: '#FFF',
    borderRadius: 8,
    padding: 16,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#FF6B6B'
  },
  passoTitulo: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
    marginTop: 12,
    marginBottom: 4
  },
  passoValor: {
    fontSize: 13,
    color: '#333',
    backgroundColor: '#f5f5f5',
    padding: 8,
    borderRadius: 4,
    fontFamily: 'monospace'
  },
  codigoLinha: {
    fontSize: 12,
    color: '#007AFF',
    backgroundColor: '#e3f2fd',
    padding: 8,
    borderRadius: 4,
    fontFamily: 'monospace',
    overflow: 'hidden'
  },
  botaoTentarNovamente: {
    flexDirection: 'row',
    backgroundColor: '#FF6B6B',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8
  },
  textoBotao: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600'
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
    borderLeftColor: '#FF6B6B'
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
    color: '#FF6B6B',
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
    backgroundColor: '#FF6B6B',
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