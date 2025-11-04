import React from 'react';
import {
  View,
  FlatList,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

export default function ListaLocalizacoes({
  localizacoes = [],
  onItemPressionar,
  onDeletar,
  carregando = false
}) {
  const handleDeletar = (id, nome) => {
    Alert.alert(
      'Deletar',
      `Deseja deletar "${nome}"?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Deletar',
          onPress: () => onDeletar && onDeletar(id),
          style: 'destructive'
        }
      ]
    );
  };

  const formatarData = (dataString) => {
    const data = new Date(dataString);
    return data.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const renderizarItem = ({ item }) => (
    <TouchableOpacity
      style={styles.itemContainer}
      onPress={() => onItemPressionar && onItemPressionar(item)}
    >
      <View style={styles.iconeContainer}>
        <MaterialIcons name="location-on" size={24} color="#007AFF" />
      </View>

      <View style={styles.conteudo}>
        <Text style={styles.titulo}>{item.nome}</Text>
        <Text style={styles.endereco}>{item.endereco || 'Endereço não disponível'}</Text>
        <Text style={styles.coordenadas}>
          {item.latitude.toFixed(4)}, {item.longitude.toFixed(4)}
        </Text>
        <Text style={styles.data}>{formatarData(item.created_at)}</Text>
      </View>

      <TouchableOpacity
        style={styles.botaoDeletar}
        onPress={() => handleDeletar(item.id, item.nome)}
      >
        <MaterialIcons name="delete" size={20} color="#FF3B30" />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  if (localizacoes.length === 0) {
    return (
      <View style={styles.vazio}>
        <MaterialIcons name="location-off" size={48} color="#ccc" />
        <Text style={styles.textoVazio}>Nenhuma localização salva</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={localizacoes}
      renderItem={renderizarItem}
      keyExtractor={(item) => item.id.toString()}
      scrollEnabled={true}
      contentContainerStyle={styles.listContainer}
    />
  );
}

const styles = StyleSheet.create({
  listContainer: {
    padding: 10,
    paddingBottom: 20
  },
  itemContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    borderRadius: 12,
    marginBottom: 10,
    padding: 12,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF'
  },
  iconeContainer: {
    marginRight: 12
  },
  conteudo: {
    flex: 1
  },
  titulo: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 4
  },
  endereco: {
    fontSize: 13,
    color: '#666',
    marginBottom: 2
  },
  coordenadas: {
    fontSize: 11,
    color: '#999',
    marginBottom: 2
  },
  data: {
    fontSize: 11,
    color: '#ccc'
  },
  botaoDeletar: {
    padding: 8
  },
  vazio: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40
  },
  textoVazio: {
    fontSize: 16,
    color: '#999',
    marginTop: 12
  }
});