# 🚀 Guia Completo de Instalação

## ✅ Passo 1: Verificar Pré-requisitos

### No seu computador (Windows/Mac/Linux):

1. **Node.js**
   - Abra o terminal/PowerShell
   - Digite: `node --version`
   - Se aparecer uma versão (ex: v18.0.0), está instalado ✅
   - Senão, baixe em: https://nodejs.org/

2. **npm**
   - Digite: `npm --version`
   - Se aparecer uma versão, está instalado ✅

3. **Git** (opcional, mas recomendado)
   - Digite: `git --version`
   - Se não tiver, baixe em: https://git-scm.com/

### No seu celular:

1. **Expo Go**
   - iOS: Baixe na App Store
   - Android: Baixe na Google Play Store
   - Certifique-se de que é o "Expo Go"

2. **Conexão com Internet**
   - Verifique se tem Wi-Fi ou dados móveis

## ✅ Passo 2: Preparar o Projeto

### Windows (PowerShell):

```powershell
# Abra o PowerShell como administrador

# Navegue até o diretório
Set-Location "c:\Users\gabriel.almeida1\geolocalização-2"

# Instale as dependências
npm install
```

### Mac/Linux (Terminal):

```bash
# Navegue até o diretório
cd c:\Users\gabriel.almeida1\geolocalização-2

# Instale as dependências
npm install
```

**Tempo estimado**: 5-10 minutos (depende da internet)

Você verá algo como:
```
added 500+ packages in 3m
```

## ✅ Passo 3: Configurar o Supabase

### No navegador:

1. Abra: https://app.supabase.com
2. Faça login
3. Acesse seu projeto
4. No menu esquerdo: **SQL Editor**
5. Clique em **New Query**
6. Copie o arquivo `SUPABASE_SQL.sql` (localizado no projeto)
7. Cole no SQL Editor
8. Clique em **Run**
9. Espere "Query executed successfully"

Se você tiver dúvidas, leia o `GUIA_SUPABASE.md`

## ✅ Passo 4: Instalar Expo CLI

### PowerShell/Terminal:

```bash
npm install -g expo-cli
```

Espere até terminar. Você verá:
```
added XX packages
```

## ✅ Passo 5: Iniciar o Projeto

### PowerShell/Terminal:

```bash
cd c:\Users\gabriel.almeida1\geolocalização-2
npm start
```

Você verá algo como:
```
Starting Expo server
Expo dev server started on http://...

📱 Expo Go app is ready at http://192.168.x.x:19000
```

## ✅ Passo 6: Conectar seu Celular

### No seu Celular:

1. **Abra o Expo Go**
2. **Toque em "Scan QR code"**
3. **Escaneie o QR code** que aparece no terminal
4. **Aguarde o carregamento** (pode levar 1-2 minutos na primeira vez)
5. **O app deve aparecer!** 🎉

### Se não funcionar:

- Certifique-se de que o celular e o computador estão na **mesma rede Wi-Fi**
- Se usando Android, tente clicar em "Use an IP address" no Expo Go e digite o IP mostrado

## ✅ Passo 7: Testando o App

### Teste a API 1 (Google Map Scraper):

1. Na aba **API 1**
2. Digite: "São Paulo"
3. Toque na lupa 🔍
4. Você deve ver o mapa centralizando em São Paulo
5. Toque em "Salvar Localização"
6. A localização será salva no Supabase

### Teste a API 2 (Google Maps Locations):

1. Na aba **API 2**
2. Digite: "Restaurante São Paulo"
3. Toque na lupa 🔍
4. Você deve ver uma lista de restaurantes
5. Clique em um resultado
6. Veja os detalhes
7. Toque em "Salvar Localização"

### Teste as Localizações Salvas:

1. Na aba **Salvas**
2. Você deve ver as localizações que salvou
3. Clique em uma para centralizá-la no mapa
4. Puxe para baixo para atualizar
5. Clique no lixo para deletar

Se tudo funcionou, **Parabéns!** 🎉

## ⚙️ Possíveis Problemas e Soluções

### ❌ "expo-cli: command not found"
**Solução**: 
```bash
npm install -g expo-cli
```

### ❌ "Cannot find module 'react-native'"
**Solução**:
```bash
npm install
```

### ❌ "Port 19000 is already in use"
**Solução**:
```bash
npx expo start -c
```
(O -c limpa o cache)

### ❌ App não conecta
**Solução**:
1. Certifique-se que celular e PC estão na mesma rede
2. Reinicie o Expo Go
3. Tente novamente

### ❌ "Permission denied" para geolocalização
**Solução**: Verifique as permissões do celular:
- iOS: Settings > App Name > Location
- Android: Settings > Apps > App Name > Permissions > Location

### ❌ "API Error 429"
**Solução**: Aguarde alguns minutos antes de fazer novas requisições

### ❌ "Supabase connection failed"
**Solução**: Verifique as chaves em `src/services/supabaseService.js`

## 📝 Próximos Passos

Depois de tudo instalado:

1. **Explore o código** nos arquivos em `src/`
2. **Leia os comentários** para entender como funciona
3. **Faça modificações** e teste em tempo real
4. **Adicione novas funcionalidades** conforme necessário

## 🎓 Estrutura Aprendida

Este projeto cobre:
- ✅ React Native com Expo
- ✅ Geolocalização
- ✅ Mapas interativos
- ✅ APIs de terceiros
- ✅ Banco de dados (Supabase)
- ✅ Navegação entre telas

## 📚 Recursos

- React Native: https://reactnative.dev/
- Expo: https://docs.expo.dev/
- Supabase: https://supabase.com/docs
- React Navigation: https://reactnavigation.org/

## ✅ Checklist Final

Antes de usar o app:

- [ ] Node.js instalado
- [ ] npm install executado
- [ ] expo-cli instalado
- [ ] Supabase configurado (SQL executado)
- [ ] Expo Go instalado no celular
- [ ] Projeto iniciado com `npm start`
- [ ] Celular conectado na mesma rede
- [ ] App carregou no Expo Go
- [ ] Testou as funcionalidades

## 🎉 Pronto!

Seu app está pronto para usar! Se tiver dúvidas, verifique os arquivos:
- `README.md` - Informações gerais
- `GUIA_SUPABASE.md` - Configuração do Supabase
- `src/` - Código-fonte com comentários

Bom desenvolvimento! 🚀