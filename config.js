// ════════════════════════════════════════════════════════════
// CONFIGURAÇÃO DA LOJA: edite só este arquivo (direto no GitHub).
// Fica ao lado do index.html. Salve e espere ~1 minuto o GitHub Pages atualizar.
// Todas estas chaves são públicas; a chave secreta (service_role) NUNCA vai aqui.
// ════════════════════════════════════════════════════════════
window.LOJA_CONFIG = {
  // Supabase: Project Settings > API
  supabaseUrl: "https://yupbmifspltdypkbqmwz.supabase.co",
  supabaseAnonKey: "sb_publishable_tSHqKoLfeAK_pwJOzgYUcQ_rl0cCCS4",

  // Pix da loja (a chave Pix aparece para o cliente, como em qualquer cobrança Pix)
  pixKey: "+5579988248449", // CPF, CNPJ, e-mail, telefone (+5579...) ou chave aleatória
  pixName: "ARACAJU COUNTRY CLUB",   // nome do recebedor (até 25 letras, sem acento)
  pixCity: "ARACAJU",                // cidade (até 15 letras, sem acento)

  // E-mail automático: URL do Web App do Google Apps Script (termina em /exec)
  emailUrl: "https://script.google.com/macros/s/AKfycbxFMOjxJJcvT1zCtPyI2sKuEbeJXRL_B2RY_Au119J71oaBhrCLFCExmP-ZwhPkfeWm0A/exec",
};
