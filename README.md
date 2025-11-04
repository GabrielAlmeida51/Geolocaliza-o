# 🗺️ Geolocalização - Aplicativo Mobile com 3 APIs de Mapas

## 📱 Descrição
Aplicativo mobile desenvolvido com **Expo + React Native** que integra **3 diferentes APIs de geolocalização** (Nominatim, LocationIQ e OpenCage), permitindo buscar localizações, exibir em mapas interativos, salvar dados no **Supabase**, e abrir localizações diretamente no **Google Maps**.

### 🌟 Destaques
- ✅ **3 APIs diferentes** de geolocalização integradas
- ✅ Geolocalização em tempo real do usuário
- ✅ Geocodificação (endereço → coordenadas)
- ✅ Geocodificação reversa (coordenadas → endereço)
- ✅ Mapas interativos com marcadores
- ✅ Armazenamento de localizações no Supabase
- ✅ Integração com Google Maps
- ✅ Interface responsiva e intuitiva

---

## 🎯 As 3 APIs de Geolocalização

### 1️⃣ **Nominatim (OpenStreetMap)** - TelaAPI1.js
- **Provedor**: OpenStreetMap
- **URL Base**: `https://nominatim.openstreetmap.org/search`
- **Características**:
  - ✅ **Gratuita** (sem limite de taxa, apenas respeitar uso responsável)
  - ✅ Dados de **OpenStreetMap** (comunidade)
  - ✅ Retorna informações detalhadas (endereço, tipo, importância)
  - ✅ Suporta múltiplos idiomas
  - ⚠️ Respostas podem ser mais lentas
- **Informações Retornadas**: Nome, endereço, cidade, estado, país, coordenadas, tipo, telefone, website, email
- **Limite**: Respeitar ~1 requisição por segundo

### 2️⃣ **LocationIQ** - TelaAPI2.js
- **Provedor**: LocationIQ
- **URL Base**: `https://us1.locationiq.com/v1/search`
- **Características**:
  - 💰 Tem versão gratuita (125k requisições/dia)
  - ✅ Baseado em dados do OpenStreetMap
  - ✅ API rápida e confiável
  - ✅ Suporta geocodificação reversa
  - ✅ Dados estruturados
- **Informações Retornadas**: Nome, endereço completo, cidade, estado, país, CEP, coordenadas, OSM ID, importância
- **Limite**: Até 125.000 requisições por dia na versão gratuita
- **Chave Configurada**: ✅ Já incluída no projeto

### 3️⃣ **OpenCage** - TelaAPI3.js
- **Provedor**: OpenCage
- **URL Base**: `https://api.opencagedata.com/geocode/v1/json`
- **Características**:
  - 💰 Versão gratuita (2.500 requisições/dia)
  - ✅ Combina múltiplas fontes de dados
  - ✅ Retorna dados estruturados em JSON
  - ✅ Suporta múltiplos idiomas
  - ✅ Fornece timezone, confiança da busca
- **Informações Retornadas**: Endereço formatado, cidade, estado, país, CEP, coordenadas, timezone, confiança, população
- **Limite**: 2.500 requisições por dia na versão gratuita
- **Chave Configurada**: ✅ Já incluída no projeto

---

## 🔄 Comparação das 3 APIs

| Característica | Nominatim | LocationIQ | OpenCage |
|---|---|---|---|
| **Custo** | Gratuito ✅ | Gratuito (125k/dia) | Gratuito (2.5k/dia) |
| **Fonte de Dados** | OpenStreetMap | OpenStreetMap | Múltiplas fontes |
| **Velocidade** | Média | Rápida | Rápida |
| **Limite de Requisições** | ~1/seg | 125.000/dia | 2.500/dia |
| **Suporta Reverse Geocoding** | Sim | Sim | Sim |
| **Dados Estruturados** | Sim | Sim | Sim |
| **Timezone** | Não | Não | Sim ✅ |
| **Confiança de Resultado** | Não | Sim | Sim ✅ |
| **Melhor para** | Uso intensivo | Balanceado | Buscas pontuais |

---

## 🛠️ Tecnologias Utilizadas

### Frontend
- **Expo 50** - Framework React Native
- **React Native** v0.73.6 - Framework Mobile
- **React Navigation** v6.5.11 - Navegação entre telas
- **React Native Maps** v1.10.0 - Mapas interativos

### Backend & APIs
- **Supabase** - Banco de dados PostgreSQL em nuvem
- **Nominatim API** - OpenStreetMap Geocoding
- **LocationIQ API** - Geocoding de localização
- **OpenCage API** - Geocoding e reversão
- **Axios** - HTTP Client

### Localização & Mapas
- **Expo Location** - Geolocalização GPS
- **React Native Maps** - Visualização de mapas

---

## 📋 Pré-requisitos

- **Node.js** v16+ instalado
- **npm** v8+
- **Expo CLI**: `npm install -g expo-cli`
- **Expo Go** instalado no celular (iOS ou Android)
- **Conexão com internet**
- **Git** configurado

---

## 📦 Instalação Passo a Passo

### 1. Clonar o Repositório

```bash
git clone https://github.com/GabrielAlmeida51/Geolocaliza-o.git
cd Geolocaliza-o
```

### 2. Instalar Dependências

```bash
npm install
```

**Isso irá instalar:**
- react-native
- expo
- react-navigation
- axios
- @supabase/supabase-js
- react-native-maps
- expo-location
- E mais...

### 3. Configurar Supabase (Banco de Dados)

1. Acesse [Supabase](https://supabase.com) e crie uma conta
2. Crie um novo projeto
3. Vá para **SQL Editor** → **New Query**
4. Copie o conteúdo do arquivo **`SUPABASE_SQL.sql`** do projeto
5. Cole no editor e execute

**Tabela criada**: `locations` com campos:
- `id` (UUID, chave primária)
- `nome` (text)
- `endereco` (text)
- `latitude` (float)
- `longitude` (float)
- `criado_em` (timestamp)

### 4. Verificar Chaves de API

As chaves já estão configuradas em `src/services/apisService.js`:
- ✅ **Nominatim**: Sem chave necessária
- ✅ **LocationIQ**: Chave incluída
- ✅ **OpenCage**: Chave incluída

Se precisar usar suas próprias chaves:

```javascript
// Em src/services/apisService.js

// Para LocationIQ
const LOCATIONIQ_KEY = 'sua_chave_aqui';

// Para OpenCage
const OPENCAGE_KEY = 'sua_chave_aqui';
```

---

## 🚀 Como Usar

### 1. Iniciar o Servidor Expo

```bash
npm start
```

Você verá um QR Code no terminal.

### 2. Abrir no Seu Celular

- **Abra o Expo Go** no celular
- **Escaneie o QR Code** exibido no terminal
- O app será carregado automaticamente

### 3. Usar a Aplicação

#### 🔍 **Aba 1 - Nominatim (OpenStreetMap)**
1. Digite um local na barra de pesquisa (ex: "Rio de Janeiro")
2. Toque na **lupa** para buscar
3. O mapa mostrará a localização
4. Detalhes completos aparecem abaixo
5. Toque em **"Salvar Localização"** para guardar no Supabase
6. Toque em **"Google Maps"** para abrir no Google Maps

#### 🌍 **Aba 2 - LocationIQ**
1. Digite um local na barra de pesquisa
2. Toque na **lupa** para buscar
3. Uma **lista de resultados** será exibida
4. **Selecione um resultado** para ver mais detalhes
5. Toque em **"Salvar Localização"** para guardar
6. Toque em **"Google Maps"** para abrir no mapa nativo

#### 🌐 **Aba 3 - OpenCage**
1. Digite um local na barra de pesquisa
2. Toque na **lupa** para buscar
3. Uma **lista de resultados** será exibida
4. **Selecione um resultado** para ver mais detalhes
5. Toque em **"Salvar Localização"** para guardar
6. Toque em **"Google Maps"** para abrir no mapa nativo

#### 💾 **Aba 4 - Localizações Salvas**
1. Todos os locais salvos aparecem aqui
2. **Toque em um item** para centralizá-lo no mapa e abrir modal de detalhes
3. **Puxe para baixo** para atualizar a lista
4. Toque em **"Deletar"** para remover uma localização
5. Toque em **"Google Maps"** para abrir no mapa nativo

---

## 📂 Estrutura do Projeto

```
geolocalização-2/
│
├── App.js                              # Arquivo principal com navegação
├── app.json                            # Configuração do Expo
├── package.json                        # Dependências do projeto
│
├── README.md                           # Este arquivo
├── SUPABASE_SQL.sql                   # SQL para criar tabelas
│
└── src/
    ├── services/
    │   ├── supabaseService.js         # Integração com Supabase
    │   ├── localizacaoService.js      # Geolocalização e geocodificação reversa
    │   └── apisService.js             # Integração com 3 APIs
    │
    ├── components/
    │   ├── BarraPesquisa.js           # Componente de barra de pesquisa
    │   ├── Mapa.js                    # Componente de mapa interativo
    │   └── ListaLocalizacoes.js       # Componente de lista
    │
    └── screens/
        ├── TelaPrincipal.js           # Tela principal (home)
        ├── TelaAPI1.js                # Nominatim (OpenStreetMap)
        ├── TelaAPI2.js                # LocationIQ
        ├── TelaAPI3.js                # OpenCage
        └── TelaLocalizacoesSalvas.js  # Localizações salvas
```

---

## 🔧 Configurações Importantes

### Permissões do App (Android/iOS)

O app solicita automaticamente permissão para:
- ✅ **Acessar localização em tempo real** (GPS)
- ✅ Localização está configurada em `app.json`

```json
"plugins": [
  [
    "expo-location",
    {
      "locationAlwaysAndWhenInUsePermission": "Permitir que o app acesse sua localização"
    }
  ]
]
```

### Supabase

**Banco de Dados Ativo:**
- URL: `https://mljxcfeuyfubifbwymgu.supabase.co`
- Tabela: `locations`

**Dados Salvos:**
- Nome da localização
- Endereço completo
- Latitude e Longitude
- Data de criação

---

## 🎨 Features Principais

### ✅ Geolocalização em Tempo Real
- Detecta a localização atual do usuário
- Exibe no mapa como marcador azul
- Atualiza automaticamente

### ✅ 3 APIs de Busca
- **Nominatim**: Dados do OpenStreetMap
- **LocationIQ**: Dados estruturados
- **OpenCage**: Dados com timezone e confiança

### ✅ Mapas Interativos
- Zoom in/out com dois dedos
- Deslocar o mapa livremente
- Marcadores para cada localização
- Informações em popup ao clicar

### ✅ Google Maps Integrado
- Abrir localização no Google Maps nativo
- Visualizar rotas e direções
- Funciona em iOS e Android

### ✅ Banco de Dados Supabase
- Salvar localizações
- Deletar localizações
- Sincronizar entre dispositivos
- Dados na nuvem

### ✅ Interface Responsiva
- Design limpo e moderno
- Bottom tabs navigation
- Modals com detalhes
- Loading states

---

## 🐛 Solução de Problemas

### ❌ Problema: App não carrega localização
**✅ Solução**: 
1. Verifique se deu permissão ao app para acessar localização
2. Certifique-se de que o GPS está ativado
3. Aguarde alguns segundos para o GPS sincronizar

### ❌ Problema: API retorna erro 429 (Too Many Requests)
**✅ Solução**: 
1. Aguarde alguns minutos antes de fazer novas requisições
2. Nominatim: máximo 1 requisição por segundo
3. LocationIQ: limite de 125k por dia
4. OpenCage: limite de 2.5k por dia

### ❌ Problema: Supabase não conecta
**✅ Solução**: 
1. Verifique as chaves em `src/services/supabaseService.js`
2. Verifique sua conexão com internet
3. Confirme que a tabela foi criada no SQL

### ❌ Problema: Mapa não aparece
**✅ Solução**: 
1. Certifique-se de ter internet ativa
2. Verifique se a localização foi carregada
3. Tente recarregar a aba (pull refresh)

### ❌ Problema: Google Maps não abre
**✅ Solução**: 
1. Verifique se Google Maps está instalado no celular
2. Tente desinstalar e reinstalar o Expo Go
3. Verifique as coordenadas selecionadas

---

## 📊 Comparação Detalhada das APIs

### 🏆 **Melhor Custo-Benefício: Nominatim**
- Completamente gratuito
- Dados precisos do OpenStreetMap
- Ideal para aplicações de produção
- ⚠️ Respeite o limite de 1 req/seg

### 🚀 **Melhor Velocidade: LocationIQ ou OpenCage**
- Ambas têm respostas rápidas
- Dados estruturados
- Versões gratuitas com limites generosos
- LocationIQ: 125k/dia (melhor)

### 🎯 **Melhor Precisão: OpenCage**
- Múltiplas fontes de dados
- Fornece confiança do resultado
- Retorna timezone automaticamente
- Ideal para aplicações críticas

---

## 🔐 Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto (opcional, as chaves já estão no código):

```env
# Supabase
SUPABASE_URL=https://mljxcfeuyfubifbwymgu.supabase.co
SUPABASE_KEY=your_supabase_key

# LocationIQ
LOCATIONIQ_KEY=pk.a07d0f34efa412c269cc438aebd2f0ce

# OpenCage
OPENCAGE_KEY=178e4ee8b78b4a8b88a1fc82b77c93ec
```

---

## 📱 Comandos Úteis

```bash
# Iniciar o app (web)
npm start

# Iniciar para Android
npm run android

# Iniciar para iOS (macOS apenas)
npm run ios

# Iniciar modo web
npm run web

# Limpar cache do Expo
expo start -c

# Ver logs do app
expo logs
```

---

## 🎓 Conteúdos Abordados

Este projeto cobre conceitos importantes de desenvolvimento mobile:

- ✅ **Geolocalização via GPS** - Localização em tempo real
- ✅ **Geocodificação** - Endereço → Coordenadas
- ✅ **Geocodificação Reversa** - Coordenadas → Endereço
- ✅ **Integração com APIs REST** - 3 APIs diferentes
- ✅ **Mapas Interativos** - React Native Maps
- ✅ **Banco de Dados em Nuvem** - Supabase PostgreSQL
- ✅ **Navegação Mobile** - Bottom Tabs Navigation
- ✅ **Permissões em Mobile** - Expo Location Permissions
- ✅ **Tratamento de Erros** - Try-catch e alerts
- ✅ **Loading States** - Activity indicators
- ✅ **HTTP Requests** - Axios com retry
- ✅ **Deep Linking** - Abrir Google Maps

---

## 🚀 Deploy

Para fazer deploy do app:

1. **Criar build para produção**
   ```bash
   eas build --platform android
   ```

2. **Ou gerar APK localmente**
   ```bash
   eas build --platform android --local
   ```

3. **Publicar no Expo**
   ```bash
   expo publish
   ```

---

## 📄 Licença

Este projeto é de código aberto e disponível sob a licença MIT.

---

## 👨‍💻 Autor

**Gabriel Almeida**
- GitHub: [@GabrielAlmeida51](https://github.com/GabrielAlmeida51)
- Projeto: [Geolocalização](https://github.com/GabrielAlmeida51/Geolocaliza-o)

---

## 📞 Suporte & Documentação

### Documentação Oficial
- [Expo Documentation](https://docs.expo.dev)
- [React Native Documentation](https://reactnative.dev)
- [Supabase Documentation](https://supabase.com/docs)

### APIs Utilizadas
- [Nominatim Documentation](https://nominatim.org/release-docs/latest/api/Overview/)
- [LocationIQ Documentation](https://locationiq.com/docs)
- [OpenCage Documentation](https://opencagedata.com/api)

### Comunidades
- [Expo Community](https://forums.expo.dev)
- [React Native Community](https://reactnativecommunity.org)

---

## ✅ Checklist Antes de Usar

- [ ] Node.js instalado (v16+)
- [ ] Expo CLI instalado globalmente
- [ ] `npm install` executado com sucesso
- [ ] SQL do Supabase importado
- [ ] Expo Go instalado no celular
- [ ] Internet ativa no celular
- [ ] Permissão de localização ativada
- [ ] GitHub clone feito com sucesso

---

## 🎉 Pronto para Começar!

Seu aplicativo está totalmente configurado e pronto para usar! 

**Próximos passos:**
1. ✅ Execute `npm install`
2. ✅ Configure o Supabase
3. ✅ Execute `npm start`
4. ✅ Escaneie o QR Code com o Expo Go
5. ✅ Comece a explorar as 3 APIs! 🗺️

**Divirta-se explorando o mundo com geolocalização!** 🌍🚀