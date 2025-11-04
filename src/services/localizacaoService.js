import * as Location from 'expo-location';

// Obter localização atual do usuário
export const obterLocalizacaoAtual = async () => {
  try {
    // Solicitar permissão
    const { status } = await Location.requestForegroundPermissionsAsync();
    
    if (status !== 'granted') {
      console.warn('Permissão de localização negada. Usando coordenadas padrão.');
      // Retorna coordenadas padrão (São Paulo) se permissão negada
      return {
        latitude: -23.5505,
        longitude: -46.6333,
        altitude: 0,
        accuracy: 50
      };
    }
    
    // Obter localização atual com timeout
    const timeoutPromise = new Promise((_, reject) =>
      setTimeout(() => reject(new Error('Timeout ao obter localização')), 8000)
    );
    
    const location = await Promise.race([
      Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
        timeInterval: 5000,
        mayShowUserSettingsDialog: true
      }),
      timeoutPromise
    ]);
    
    return {
      latitude: location.coords.latitude,
      longitude: location.coords.longitude,
      altitude: location.coords.altitude || 0,
      accuracy: location.coords.accuracy || 50
    };
  } catch (erro) {
    console.error('Erro ao obter localização:', erro.message);
    console.warn('Usando coordenadas padrão: São Paulo');
    // Retorna coordenadas padrão em caso de erro
    return {
      latitude: -23.5505,
      longitude: -46.6333,
      altitude: 0,
      accuracy: 50
    };
  }
};

// Geocodificação: Converter endereço em coordenadas
export const geocodificar = async (endereco) => {
  try {
    // Timeout personalizado para evitar travamentos
    const timeoutPromise = new Promise((_, reject) =>
      setTimeout(() => reject(new Error('Timeout na geocodificação')), 8000)
    );
    
    const resultados = await Promise.race([
      Location.geocodeAsync(endereco),
      timeoutPromise
    ]);
    
    if (resultados.length > 0) {
      const resultado = resultados[0];
      return {
        latitude: resultado.latitude,
        longitude: resultado.longitude,
        endereco: endereco
      };
    } else {
      throw new Error('Endereço não encontrado');
    }
  } catch (erro) {
    console.error('Erro ao geocodificar:', erro);
    // Retorna coordenadas padrão (São Paulo) em caso de erro
    console.warn('Usando coordenadas padrão: São Paulo');
    return {
      latitude: -23.5505,
      longitude: -46.6333,
      endereco: 'São Paulo (padrão)'
    };
  }
};

// Geocodificação reversa: Converter coordenadas em endereço
export const geocodificacaoReversa = async (latitude, longitude) => {
  try {
    const resultados = await Location.reverseGeocodeAsync({
      latitude,
      longitude
    });
    
    if (resultados.length > 0) {
      const resultado = resultados[0];
      const endereco = `${resultado.street || ''} ${resultado.city || ''} ${resultado.region || ''} ${resultado.country || ''}`.trim();
      return endereco;
    }
    
    return 'Endereço não encontrado';
  } catch (erro) {
    console.error('Erro na geocodificação reversa:', erro);
    return 'Coordenada desconhecida';
  }
};

// Calcular distância entre dois pontos (Fórmula de Haversine)
export const calcularDistancia = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Raio da Terra em km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distancia = R * c;
  
  return distancia.toFixed(2);
};