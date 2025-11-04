# 📦 Guia de Configuração do Supabase

## Passo 1: Acessar o Supabase

1. Acesse: https://app.supabase.com
2. Faça login com sua conta
3. Selecione seu projeto

## Passo 2: Acessar o SQL Editor

1. No menu esquerdo, clique em **"SQL Editor"**
2. Clique em **"New Query"**
3. Selecione **"Create a new query"**

## Passo 3: Executar o SQL

1. Abra o arquivo `SUPABASE_SQL.sql` deste projeto
2. Copie todo o conteúdo
3. Cole no editor SQL do Supabase
4. Clique em **"Run"** (ícone de play)

Se tudo correr bem, você verá:
✅ "Query executed successfully"

## Passo 4: Verificar a Tabela

1. No menu esquerdo, clique em **"Table Editor"**
2. Você verá a tabela **"locations"** criada
3. Verifique que as colunas estão corretas:
   - id (BIGINT, Primary Key)
   - nome (VARCHAR)
   - latitude (NUMERIC)
   - longitude (NUMERIC)
   - endereco (TEXT)
   - timestamp (TIMESTAMP)
   - created_at (TIMESTAMP)

## Passo 5: Verificar Row Level Security (RLS)

1. Clique na tabela "locations"
2. Vá para a aba "RLS"
3. Você verá as políticas criadas:
   - Permitir leitura pública
   - Permitir inserção pública
   - Permitir atualização pública
   - Permitir deleção pública

Se as políticas não aparecerem, execute novamente o SQL e depois habilite manualmente:

### Para Habilitar RLS Manualmente:

1. Na aba "RLS", clique em **"Enable RLS"**
2. Clique em **"Create policy"** para cada operação:
   - SELECT: `SELECT (true)`
   - INSERT: `INSERT (true)`
   - UPDATE: `UPDATE (true)`
   - DELETE: `DELETE (true)`

## Passo 6: Testar a Conexão (Opcional)

1. No SQL Editor, execute:
```sql
INSERT INTO locations (nome, latitude, longitude, endereco)
VALUES ('Teste', -23.5505, -46.6333, 'São Paulo, SP');

SELECT * FROM locations;
```

2. Se os dados aparecerem, a conexão está funcionando!

## 🔑 Credenciais do Seu Projeto

As seguintes credenciais já estão configuradas no app:

```
URL: https://mljxcfeuyfubifbwymgu.supabase.co
Chave Pública: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1sanhjZmV1eWZ1YmlmYnd5bWd1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE2NzQ5ODksImV4cCI6MjA3NzI1MDk4OX0.FLvUPlCfZkgotCH_vYQqGqnJrakmyGc2z54LUTPOWLw
```

⚠️ **Importante**: Nunca compartilhe sua **chave secreta** (Service Role Key)

## 📊 Estrutura da Tabela

| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | BIGINT | Identificador único (auto-gerado) |
| nome | VARCHAR(255) | Nome do local |
| latitude | NUMERIC(10,8) | Latitude do local |
| longitude | NUMERIC(11,8) | Longitude do local |
| endereco | TEXT | Endereço completo |
| timestamp | TIMESTAMP | Quando foi criado |
| created_at | TIMESTAMP | Quando foi inserido no banco |

## ✅ Verificação Final

Após completar todos os passos, você pode:

1. ✅ Inserir localizações pelo app
2. ✅ Visualizar localizações em "Localizações Salvas"
3. ✅ Deletar localizações
4. ✅ Ver dados em tempo real no Supabase

## 🔗 Recursos Úteis

- Documentação Supabase: https://supabase.com/docs
- Supabase Dashboard: https://app.supabase.com
- SQL Documentation: https://www.postgresql.org/docs/

## ❓ Dúvidas Frequentes

**P: Posso mudar o nome da tabela?**
A: Sim, mas terá que atualizar em `supabaseService.js` também.

**P: Posso adicionar mais colunas?**
A: Sim, execute um ALTER TABLE no SQL Editor.

**P: Como faço backup dos dados?**
A: No Dashboard > Settings > Backups

**P: Preciso de autenticação?**
A: Não para este projeto, mas pode adicionar em produção.

Pronto! 🎉 Seu Supabase está configurado!