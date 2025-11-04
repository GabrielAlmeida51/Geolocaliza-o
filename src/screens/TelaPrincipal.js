import React, { useState, useCallback } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  TouchableOpacity,
  Alert,
  Linking,
  Platform
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import BarraPesquisa from '../components/BarraPesquisa';
import Mapa from '../components/Mapa';
import { buscarComNominatim } from '../services/apisService';

export default function TelaPrincipal() {
  const insets = useSafeAreaInsets();
  const [carregando, setCarregando] = useState(false);
  const [localizacao, setLocalizacao] = useState(null);
  const [localSelecionado, setLocalSelecionado] = useState(null);

  const abrirGoogleMaps = useCallback(() => {
    if (!localSelecionado) {
      Alert.alert('Atenção', 'Pesquise um local primeiro');
      return;
    }

    const { latitude, longitude, nome } = localSelecionado;
    
    const urlGoogle = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;
    
    Linking.openURL(urlGoogle).catch(() => {
      Alert.alert('Erro', 'Não foi possível abrir o Google Maps');
    });
  }, [localSelecionado]);

  const handlePesquisar = useCallback(async (texto) => {
    if (!texto.trim()) {
      Alert.alert('Atenção', 'Digite um local para pesquisar');
      return;
    }

    setCarregando(true);

    try {
      const resultados = await buscarComNominatim(texto);

      if (!resultados || resultados.length === 0) {
        Alert.alert('Nenhum resultado', 'Nenhum local encontrado');
        setLocalizacao(null);
        setLocalSelecionado(null);
        return;
      }

      const primeiroResultado = resultados[0];

      setLocalizacao({
        latitude: parseFloat(primeiroResultado.latitude),
        longitude: parseFloat(primeiroResultado.longitude),
        latitudeDelta: 0.05,
        longitudeDelta: 0.05
      });

      setLocalSelecionado({
        nome: primeiroResultado.titulo,
        endereco: primeiroResultado.endereco,
        cidade: primeiroResultado.cidade,
        estado: primeiroResultado.estado,
        pais: primeiroResultado.pais,
        latitude: parseFloat(primeiroResultado.latitude),
        longitude: parseFloat(primeiroResultado.longitude),
        tipo: primeiroResultado.tipo
      });

    } catch (erro) {
      console.error('Erro na pesquisa:', erro);
      Alert.alert('Erro', 'Erro ao pesquisar: ' + erro.message);
      setLocalizacao(null);
      setLocalSelecionado(null);
    } finally {
      setCarregando(false);
    }
  }, []);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.titulo}>Geolocalização</Text>
          <Text style={styles.subtitulo}>Nominatim - OpenStreetMap</Text>
        </View>
        <MaterialIcons name="location-on" size={32} color="#007AFF" />
      </View>

      {/* Barra de Pesquisa */}
      <BarraPesquisa
        onPesquisar={handlePesquisar}
        carregando={carregando}
      />

      {/* Mapa */}
      <View style={styles.mapaContainer}>
        <Mapa
          localizacao={localizacao}
          marcadores={
            localSelecionado
              ? [{
                  latitude: localSelecionado.latitude,
                  longitude: localSelecionado.longitude,
                  titulo: localSelecionado.nome,
                  descricao: localSelecionado.endereco,
                  cor: '#FF3B30'
                }]
              : []
          }
          altura="100%"
          carregando={carregando}
        />
      </View>

      {/* Informações e Botão */}
      <ScrollView
        style={styles.infoContainer}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1 }}
      >
        {localSelecionado ? (
          <View style={styles.conteudoInfo}>
            {/* Card - Local */}
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <MaterialIcons name="location-on" size={24} color="#FF6B6B" />
                <Text style={styles.cardTitulo}>Localização</Text>
              </View>
              <Text style={styles.nomeLocal}>{localSelecionado.nome}</Text>
              {localSelecionado.endereco && (
                <Text style={styles.endereco}>{localSelecionado.endereco}</Text>
              )}
              {localSelecionado.cidade && (
                <Text style={styles.cidade}>
                  {localSelecionado.cidade}
                  {localSelecionado.estado ? `, ${localSelecionado.estado}` : ''}
                </Text>
              )}
            </View>

            {/* Card - Coordenadas */}
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <MaterialIcons name="pin-drop" size={24} color="#007AFF" />
                <Text style={styles.cardTitulo}>Coordenadas GPS</Text>
              </View>

              <View style={styles.coordenadaLinha}>
                <Text style={styles.label}>Latitude</Text>
                <Text style={styles.valor}>
                  {localSelecionado.latitude.toFixed(6)}°
                </Text>
              </View>

              <View style={styles.divisor} />

              <View style={styles.coordenadaLinha}>
                <Text style={styles.label}>Longitude</Text>
                <Text style={styles.valor}>
                  {localSelecionado.longitude.toFixed(6)}°
                </Text>
              </View>

              {/* Coordenadas Completas */}
              <View style={styles.coordenadasCompletas}>
                <Text style={styles.labelCompleta}>Formato Decimal:</Text>
                <View style={styles.boxCoordenadas}>
                  <Text style={styles.textoCoordenadas}>
                    {localSelecionado.latitude.toFixed(6)}, {localSelecionado.longitude.toFixed(6)}
                  </Text>
                </View>
              </View>
            </View>

            {/* Botão Google Maps */}
            <TouchableOpacity
              style={styles.botaoGoogleMaps}
              onPress={abrirGoogleMaps}
              disabled={carregando}
            >
              <MaterialIcons name="directions" size={22} color="#FFF" />
              <Text style={styles.textoBotao}>Abrir no Google Maps</Text>
              <MaterialIcons name="open-in-new" size={18} color="#FFF" />
            </TouchableOpacity>

            {/* Espaço extra no final */}
            <View style={{ height: 20 }} />
          </View>
        ) : (
          <View style={styles.vazio}>
            <MaterialIcons name="search-off" size={60} color="#ddd" />
            <Text style={styles.textoVazio}>Pesquise um local</Text>
            <Text style={styles.textoVazioSub}>
              Digite o nome de uma cidade, endereço ou ponto de interesse acima
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5'
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: '#eee'
  },
  titulo: {
    fontSize: 26,
    fontWeight: '700',
    color: '#000',
    marginBottom: 2
  },
  subtitulo: {
    fontSize: 11,
    color: '#999',
    fontWeight: '500'
  },
  mapaContainer: {
    height: 220,
    backgroundColor: '#e0e0e0',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd'
  },
  infoContainer: {
    flex: 1,
    backgroundColor: '#FFF',
    paddingHorizontal: 14,
    paddingTop: 14,
    paddingBottom: 16
  },
  conteudoInfo: {
    gap: 12
  },
  card: {
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#eee',
    gap: 10
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10
  },
  cardTitulo: {
    fontSize: 15,
    fontWeight: '600',
    color: '#000'
  },
  nomeLocal: {
    fontSize: 15,
    fontWeight: '600',
    color: '#000',
    marginTop: 4
  },
  endereco: {
    fontSize: 12,
    color: '#666',
    lineHeight: 18
  },
  cidade: {
    fontSize: 12,
    color: '#999',
    marginTop: 4
  },
  coordenadaLinha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  label: {
    fontSize: 12,
    fontWeight: '500',
    color: '#666'
  },
  valor: {
    fontSize: 13,
    fontWeight: '600',
    color: '#007AFF',
    fontFamily: 'Courier New'
  },
  divisor: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 4
  },
  coordenadasCompletas: {
    marginTop: 8,
    gap: 6
  },
  labelCompleta: {
    fontSize: 11,
    fontWeight: '500',
    color: '#999'
  },
  boxCoordenadas: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8
  },
  textoCoordenadas: {
    fontSize: 12,
    fontFamily: 'Courier New',
    color: '#000',
    fontWeight: '500'
  },
  botaoGoogleMaps: {
    flexDirection: 'row',
    backgroundColor: '#34C759',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginTop: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 4
  },
  textoBotao: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFF'
  },
  vazio: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 20
  },
  textoVazio: {
    fontSize: 18,
    fontWeight: '600',
    color: '#999'
  },
  textoVazioSub: {
    fontSize: 13,
    color: '#ccc',
    textAlign: 'center',
    lineHeight: 18
  }
});