-- Tabela para armazenar localizações
CREATE TABLE locations (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  nome VARCHAR(255) NOT NULL,
  latitude NUMERIC(10, 8) NOT NULL,
  longitude NUMERIC(11, 8) NOT NULL,
  endereco TEXT,
  timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Índice para melhorar buscas por localização geográfica
CREATE INDEX idx_locations_coordinates ON locations(latitude, longitude);

-- Habilitar Row Level Security (RLS)
ALTER TABLE locations ENABLE ROW LEVEL SECURITY;

-- Política para permitir leitura pública
CREATE POLICY "Permitir leitura pública" ON locations
  FOR SELECT USING (true);

-- Política para permitir inserção pública
CREATE POLICY "Permitir inserção pública" ON locations
  FOR INSERT WITH CHECK (true);

-- Política para permitir atualização pública
CREATE POLICY "Permitir atualização pública" ON locations
  FOR UPDATE USING (true) WITH CHECK (true);

-- Política para permitir deleção pública
CREATE POLICY "Permitir deleção pública" ON locations
  FOR DELETE USING (true);