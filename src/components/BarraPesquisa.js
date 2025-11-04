import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

export default function BarraPesquisa({
  onPesquisar,
  carregando = false
}) {
  const [texto, setTexto] = useState('');

  const handlePesquisar = () => {
    if (texto.trim()) {
      onPesquisar(texto.trim());
    }
  };

  const limparPesquisa = () => {
    setTexto('');
  };

  return (
    <View style={styles.container}>
      <View style={styles.barraPesquisa}>
        <MaterialIcons
          name="search"
          size={20}
          color="#666"
          style={styles.iconePesquisa}
        />

        <TextInput
          style={styles.input}
          placeholder="Pesquisar um local..."
          placeholderTextColor="#999"
          value={texto}
          onChangeText={setTexto}
          onSubmitEditing={handlePesquisar}
          editable={!carregando}
          returnKeyType="search"
        />

        {texto.length > 0 && !carregando && (
          <TouchableOpacity onPress={limparPesquisa} style={styles.botaoLimpar}>
            <MaterialIcons name="close" size={20} color="#999" />
          </TouchableOpacity>
        )}

        {carregando && (
          <ActivityIndicator size="small" color="#007AFF" style={styles.carregando} />
        )}
      </View>

      <TouchableOpacity
        style={[
          styles.botaoPesquisa,
          (carregando || !texto.trim()) && styles.botaoPesquisaDesabilitado
        ]}
        onPress={handlePesquisar}
        disabled={carregando || !texto.trim()}
      >
        {carregando ? (
          <ActivityIndicator size="small" color="#FFF" />
        ) : (
          <MaterialIcons name="search" size={24} color="#FFF" />
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#FFF',
    alignItems: 'center',
    gap: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee'
  },
  barraPesquisa: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 24,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#ddd'
  },
  iconePesquisa: {
    marginRight: 10
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: '#000',
    padding: 0
  },
  botaoLimpar: {
    padding: 4
  },
  carregando: {
    marginLeft: 8
  },
  botaoPesquisa: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3
  },
  botaoPesquisaDesabilitado: {
    backgroundColor: '#ccc'
  }
});