import React, { useMemo } from 'react';
import {
  View,
  StyleSheet,
  Text,
  ActivityIndicator
} from 'react-native';
import MapView, { Marker } from 'react-native-maps';

export default function Mapa({
  localizacao = null,
  marcadores = [],
  altura = '40%',
  carregando = false
}) {
  const coordenadas = useMemo(() => {
    if (localizacao?.latitude && localizacao?.longitude) {
      return {
        latitude: localizacao.latitude,
        longitude: localizacao.longitude,
        latitudeDelta: 0.05,
        longitudeDelta: 0.05
      };
    }
    
    // Padrão: São Paulo
    return {
      latitude: -23.5505,
      longitude: -46.6333,
      latitudeDelta: 0.05,
      longitudeDelta: 0.05
    };
  }, [localizacao]);

  if (carregando) {
    return (
      <View style={[styles.container, { height: altura }]}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <View style={[styles.container, { height: altura }]}>
      <MapView
        style={styles.mapa}
        initialRegion={coordenadas}
        region={coordenadas}
        zoomEnabled={true}
        scrollEnabled={true}
        pitchEnabled={true}
        rotateEnabled={true}
      >
        {marcadores && marcadores.map((marcador, indice) => (
          <Marker
            key={indice}
            coordinate={{
              latitude: marcador.latitude,
              longitude: marcador.longitude
            }}
            title={marcador.titulo || 'Local'}
            description={marcador.descricao || ''}
            pinColor={marcador.cor || '#FF3B30'}
          />
        ))}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: '#e0e0e0',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd'
  },
  mapa: {
    flex: 1
  }
});