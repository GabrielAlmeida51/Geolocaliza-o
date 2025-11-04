import axios from 'axios';

// ========================================
// NOMINATIM API (OpenStreetMap)
// ========================================
const NOMINATIM_URL = 'https://nominatim.openstreetmap.org/search';

export const buscarComNominatim = async (query, tentativa = 1) => {
  try {
    const response = await axios.get(NOMINATIM_URL, {
      params: {
        q: query,
        format: 'json',
        limit: 10,
        addressdetails: 1,
        extratags: 1
      },
      timeout: 10000, // 10 segundos de timeout
      headers: {
        'User-Agent': 'GeolocalizacaoApp/1.0 (+http://example.com)'
      }
    });

    if (!response.data || response.data.length === 0) {
      return [];
    }

    return response.data.map(item => ({
      titulo: item.name || item.address?.name || query,
      endereco: item.address?.house_number ? 
        `${item.address.house_number} ${item.address.road || ''}` : 
        (item.address?.road || 'Sem endereço'),
      cidade: item.address?.city || item.address?.town || item.address?.village || 'Sem cidade',
      estado: item.address?.state || '',
      pais: item.address?.country || '',
      latitude: parseFloat(item.lat),
      longitude: parseFloat(item.lon),
      tipo: item.type || item.class || 'Local',
      categoria: item.category || '',
      populacao: item.extratags?.population || 0,
      website: item.extratags?.website || '',
      telefone: item.extratags?.phone || '',
      email: item.extratags?.email || '',
      displayName: item.display_name,
      importancia: item.importance || 0
    }));
  } catch (erro) {
    // Tenta novamente uma vez em caso de erro de rede
    if ((erro.code === 'ECONNABORTED' || erro.code === 'ETIMEDOUT' || erro.message.includes('Network')) && tentativa < 2) {
      console.warn(`Tentando novamente busca Nominatim (tentativa ${tentativa + 1})...`);
      return buscarComNominatim(query, tentativa + 1);
    }
    
    console.error('Erro ao buscar com Nominatim:', erro.message);
    throw erro;
  }
};

// ========================================
// LOCATIONIQ API
// ========================================
// 🔑 IMPORTANTE: Chave configurada!
const LOCATIONIQ_URL = 'https://us1.locationiq.com/v1/search';
const LOCATIONIQ_KEY = 'pk.a07d0f34efa412c269cc438aebd2f0ce'; // ✅ CHAVE ATIVA

export const buscarComLocationIQ = async (query, tentativa = 1) => {
  try {
    if (LOCATIONIQ_KEY === 'SUA_CHAVE_AQUI') {
      throw new Error('Chave da LocationIQ não configurada! Configure LOCATIONIQ_KEY em apisService.js');
    }

    const response = await axios.get(LOCATIONIQ_URL, {
      params: {
        key: LOCATIONIQ_KEY,
        q: query,
        format: 'json',
        limit: 10,
        addressdetails: 1
      },
      timeout: 10000, // 10 segundos de timeout
      headers: {
        'User-Agent': 'GeolocalizacaoApp/1.0 (+http://example.com)'
      }
    });

    if (!response.data || response.data.length === 0) {
      return [];
    }

    return response.data.map(item => {
      const address = item.address || {};
      return {
        titulo: item.name || address.name || query,
        endereco: address.house_number ? 
          `${address.house_number} ${address.road || ''}` : 
          (address.road || 'Sem endereço'),
        cidade: address.city || address.town || address.village || 'Sem cidade',
        estado: address.state || address.province || '',
        pais: address.country || '',
        cep: address.postcode || '',
        latitude: parseFloat(item.lat),
        longitude: parseFloat(item.lon),
        tipo: item.class || item.type || 'Local',
        categoria: item.type || '',
        importancia: item.importance || 0,
        displayName: item.display_name,
        osm_id: item.osm_id,
        osm_type: item.osm_type
      };
    });
  } catch (erro) {
    if (erro.message.includes('não configurada')) {
      throw erro;
    }
    
    // Tenta novamente uma vez em caso de erro de rede
    if ((erro.code === 'ECONNABORTED' || erro.code === 'ETIMEDOUT' || erro.message.includes('Network')) && tentativa < 2) {
      console.warn(`Tentando novamente busca LocationIQ (tentativa ${tentativa + 1})...`);
      return buscarComLocationIQ(query, tentativa + 1);
    }
    
    console.error('Erro ao buscar com LocationIQ:', erro.message);
    throw erro;
  }
};

// ========================================
// OPENCAGE API
// ========================================
// 🔑 IMPORTANTE: Chave configurada!
const OPENCAGE_URL = 'https://api.opencagedata.com/geocode/v1/json';
const OPENCAGE_KEY = '178e4ee8b78b4a8b88a1fc82b77c93ec'; // ✅ CHAVE ATIVA

export const buscarComOpenCage = async (query, tentativa = 1) => {
  try {
    if (OPENCAGE_KEY === 'SUA_CHAVE_AQUI') {
      throw new Error('Chave da OpenCage não configurada! Configure OPENCAGE_KEY em apisService.js');
    }

    const response = await axios.get(OPENCAGE_URL, {
      params: {
        q: query,
        key: OPENCAGE_KEY,
        limit: 10,
        language: 'pt',
        no_annotations: 0
      },
      timeout: 10000, // 10 segundos de timeout
      headers: {
        'User-Agent': 'GeolocalizacaoApp/1.0 (+http://example.com)'
      }
    });

    if (!response.data.results || response.data.results.length === 0) {
      return [];
    }

    return response.data.results.map(item => {
      const components = item.components || {};
      return {
        titulo: item.formatted?.split(',')[0] || query,
        endereco: item.formatted || 'Sem endereço',
        cidade: components.city || components.town || components.village || 'Sem cidade',
        estado: components.state || components.region || '',
        pais: components.country || '',
        cep: components.postcode || '',
        latitude: item.geometry.lat,
        longitude: item.geometry.lng,
        tipo: components.place_category || 'Local',
        categoria: components.place_rank ? `Rank: ${components.place_rank}` : '',
        populacao: components.population || 0,
        website: item.annotations?.website || '',
        timezone: item.annotations?.timezone?.name || '',
        confianca: item.confidence || 0,
        displayName: item.formatted
      };
    });
  } catch (erro) {
    if (erro.message.includes('não configurada')) {
      throw erro;
    }
    
    // Tenta novamente uma vez em caso de erro de rede
    if ((erro.code === 'ECONNABORTED' || erro.code === 'ETIMEDOUT' || erro.message.includes('Network')) && tentativa < 2) {
      console.warn(`Tentando novamente busca OpenCage (tentativa ${tentativa + 1})...`);
      return buscarComOpenCage(query, tentativa + 1);
    }
    
    console.error('Erro ao buscar com OpenCage:', erro.message);
    throw erro;
  }
};

// Função para formatar resultado padronizado
export const formatarResultado = (dados, fonte = 'nominatim') => {
  return {
    titulo: dados.titulo || 'Sem título',
    endereco: dados.endereco || 'Sem endereço',
    cidade: dados.cidade || 'Sem cidade',
    estado: dados.estado || '',
    pais: dados.pais || '',
    latitude: dados.latitude,
    longitude: dados.longitude,
    tipo: dados.tipo || 'Local',
    categoria: dados.categoria || '',
    telefone: dados.telefone || 'Sem telefone',
    website: dados.website || 'Sem website',
    fonte: fonte
  };
};