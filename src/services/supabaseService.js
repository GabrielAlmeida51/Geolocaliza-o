import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://mljxcfeuyfubifbwymgu.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1sanhjZmV1eWZ1YmlmYnd5bWd1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE2NzQ5ODksImV4cCI6MjA3NzI1MDk4OX0.FLvUPlCfZkgotCH_vYQqGqnJrakmyGc2z54LUTPOWLw';

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

// Buscar todas as localizações
export const obterLocalizacoes = async () => {
  try {
    const { data, error } = await supabase
      .from('locations')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data;
  } catch (erro) {
    console.error('Erro ao obter localizações:', erro);
    return [];
  }
};

// Salvar nova localização
export const salvarLocalizacao = async (nome, latitude, longitude, endereco) => {
  try {
    const { data, error } = await supabase
      .from('locations')
      .insert([
        {
          nome,
          latitude,
          longitude,
          endereco,
          timestamp: new Date().toISOString()
        }
      ])
      .select();
    
    if (error) throw error;
    return data;
  } catch (erro) {
    console.error('Erro ao salvar localização:', erro);
    throw erro;
  }
};

// Deletar localização
export const deletarLocalizacao = async (id) => {
  try {
    const { error } = await supabase
      .from('locations')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
    return true;
  } catch (erro) {
    console.error('Erro ao deletar localização:', erro);
    throw erro;
  }
};

// Atualizar localização
export const atualizarLocalizacao = async (id, nome, endereco) => {
  try {
    const { data, error } = await supabase
      .from('locations')
      .update({
        nome,
        endereco
      })
      .eq('id', id)
      .select();
    
    if (error) throw error;
    return data;
  } catch (erro) {
    console.error('Erro ao atualizar localização:', erro);
    throw erro;
  }
};