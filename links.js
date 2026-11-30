// Panteão da Bola · página de links (30/11/2026)
// ÚNICO arquivo que precisa mudar no dia a dia. Depois de editar, abra a página para conferir e publique
// (passo a passo no LEIAME.md). Para esconder um item sem apagar, troque `ativo: true` por `ativo: false`.

window.PANTEAO_LINKS = {
  atualizado: '2026-11-30',

  perfil: {
    kicker: 'Arquivo da Libertadores · desde 1960',
    bio: 'História e tradição do futebol sul-americano, com dados. Campanhas, personagens e números, jogo a jogo.',
    assinatura: 'Com Gabriel Cainã',
  },

  // O cartaz de cima. Troque a cada vídeo novo (a imagem vai em assets/, em 16:9, até ~150 KB).
  destaque: {
    ativo: true,
    carimbo: 'No ar',
    rotulo: 'Episódio 1',
    titulo: 'Os 10 clubes mais tradicionais da história da Libertadores',
    texto: 'A Libertadores inteira, jogo a jogo, de 1960 a 2026. O resultado não é a tabela de títulos.',
    detalhe: '23 min · YouTube',
    idiomas: 'Áudio em português, español e English',
    botao: 'Assistir no YouTube',
    url: 'https://youtu.be/XuhuRsDXbqc',
    imagem: 'assets/ep01-capa.jpg',
    alt: 'Capa do episódio 1: os 10 clubes mais tradicionais da Libertadores',
  },

  // Os bilhetes, na ordem em que aparecem. `icone`: youtube, instagram, tiktok, x, facebook, threads, kwai.
  redes: [
    { ativo: true, icone: 'youtube', nome: 'YouTube', arroba: '@panteaodabola',
      texto: 'Os episódios completos', url: 'https://www.youtube.com/@panteaodabola?sub_confirmation=1' },
    { ativo: true, icone: 'instagram', nome: 'Instagram', arroba: '@panteaodabola',
      texto: 'Reels, carrosséis e bastidores', url: 'https://www.instagram.com/panteaodabola/' },
    { ativo: true, icone: 'tiktok', nome: 'TikTok', arroba: '@panteao.da.bola',
      texto: 'A história da Libertadores em curtos', url: 'https://www.tiktok.com/@panteao.da.bola' },
    { ativo: true, icone: 'x', nome: 'X', arroba: '@panteaodabola',
      texto: 'Números e conversa sobre cada jogo', url: 'https://x.com/PanteaoDaBola' },
    { ativo: true, icone: 'facebook', nome: 'Facebook', arroba: 'Panteão da Bola',
      texto: 'Vídeos e posts com link', url: 'https://www.facebook.com/profile.php?id=61597189526048' },
    // Kwai: ligar quando o perfil existir (docs/redes-sociais/estreia/THREADS-KWAI.md).
    { ativo: true, icone: 'threads', nome: 'Threads', arroba: '@panteaodabola',
      texto: 'Conversa sobre cada jogo', url: 'https://www.threads.com/@panteaodabola' },
    { ativo: false, icone: 'kwai', nome: 'Kwai', arroba: '@panteaodabola',
      texto: 'Os curtos da Libertadores', url: 'https://www.kwai.com/@panteaodabola' },
  ],

  // Curtos recentes (até uns 4). O mais novo em cima. Nada que revele posição do ranking antes da hora.
  recentes: [
    { ativo: true, rede: 'Shorts', titulo: 'A campanha que some da tabela: São Caetano, 2002',
      url: 'https://youtube.com/shorts/faKxMKdZCn4' },
    { ativo: true, rede: 'Shorts', titulo: 'Palmeiras × Estudiantes, 1968: o terceiro jogo no Centenario',
      url: 'https://youtube.com/shorts/hVqH4wm3g9U' },
  ],

  contato: {
    ativo: true,
    email: 'panteao.futebol@gmail.com',
    texto: 'Parcerias, correções e sugestões de pauta',
  },

  rodape: 'Dados: arquivo próprio da Libertadores, montado a partir da RSSSF.',
};
