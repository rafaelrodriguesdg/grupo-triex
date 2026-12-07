// Presets padrão do gerador.
import { IMG_HERO, IMG_SECTION } from './constants.js';

// ---------- presets ----------
const P = (type, fields) => ({ type, fields });
const PRESETS = {
  blank: { headerLabel: 'Comunicado', headerTitle: 'Título da mensagem', headerHighlight: '', name: 'Em branco', subject: 'Novo e-mail {marca}', preheader: '', blocks: [] },
  newsletter: {
    headerLabel: "Newsletter", headerTitle: "", headerHighlight: "",
    name: 'Newsletter', subject: 'Newsletter {marca}, [mês] de 2026', preheader: 'Resumo do mês: mercado, operações e próximos eventos.',
    blocks: [
      P('hero', { title: 'Destaques de [mês] no mercado', lead: 'Reunimos os principais movimentos do mês e o que eles representam para a sua operação.', btnLabel: 'Ler a edição completa', btnUrl: '[URL_EDICAO]', support: '', imgUrl: IMG_HERO, imgAlt: 'Campo de cana-de-açúcar' }),
      P('divider', {}),
      P('section', { num: '01', title: 'Título da primeira matéria', body: 'Resumo da matéria em duas ou três linhas, com o fato principal e o dado que sustenta a leitura.', linkLabel: 'Ler matéria', linkUrl: '[URL_MATERIA_01]', imgUrl: IMG_SECTION, imgAlt: 'Torres de transmissão de energia ao pôr do sol' }),
      P('divider', {}),
      P('section', { num: '02', title: 'Título da segunda matéria', body: 'Resumo da segunda matéria. Sem imagem, o texto ocupa a largura do conteúdo.', linkLabel: 'Ler matéria', linkUrl: '[URL_MATERIA_02]', imgUrl: '', imgAlt: '' }),
      P('divider', {}),
      P('quote', { text: 'Frase de destaque da edição, em uma linha forte.', source: '[Nome], [cargo]' }),
      P('panel', { title: 'Fale com a nossa equipe', text: 'Tire dúvidas sobre esta edição ou sobre os nossos serviços.', btnLabel: 'Falar com a equipe', btnUrl: '[URL_CONTATO]' }),
    ],
  },
  prospeccao: {
    headerLabel: "Relacionamento comercial", headerTitle: "Uma conversa sobre", headerHighlight: "o seu contrato",
    name: 'Prospecção comercial', subject: '[Empresa] e {marca}: proposta de conversa', preheader: 'Uma conversa de 20 minutos para avaliar o seu contrato atual.',
    blocks: [
      P('paragraph', { html: 'Prezado(a) [Nome],' }),
      P('paragraph', { html: 'Sou [Nome do remetente] e cuido do relacionamento comercial da {marca} com empresas do setor de [setor]. Gostaria de apresentar como podemos apoiar a [Empresa] em três frentes.' }),
      P('numlist', { title: '', items: [
        { title: 'Diagnóstico do contrato atual', desc: 'Análise de consumo, volumes e condições vigentes.' },
        { title: 'Proposta comparativa', desc: 'Cenários de preço e prazo lado a lado, para decisão interna.' },
        { title: 'Acompanhamento da operação', desc: 'Relatórios mensais e contato direto com a equipe.' },
      ] }),
      P('paragraph', { html: 'Podemos agendar uma conversa de 20 minutos nesta semana?' }),
      P('button', { label: 'Agendar conversa', url: '[URL_AGENDA]', style: 'Botão', support: '' }),
      P('signature', { closing: 'Atenciosamente,', name: '[Nome do remetente]', role: '[Cargo]', phone: '[+55 00 0000-0000]' }),
    ],
  },
  proposta: {
    headerLabel: "Orçamento", headerTitle: "Seu orçamento está", headerHighlight: "disponível",
    name: 'Envio de proposta/orçamento', subject: 'Orçamento [ORC-2026-0000], {marca}', preheader: 'Segue o orçamento para análise. Válido até [dd/mm/aaaa], 18h.',
    blocks: [
      P('paragraph', { html: 'Prezados,' }),
      P('paragraph', { html: 'Segue o orçamento <strong>[ORC-2026-0000]</strong> para análise, com volumes, preços e condições comerciais. O documento completo está disponível no link abaixo.' }),
      P('highlight', { label: 'Validade da proposta', value: '[dd/mm/aaaa], 18h', note: 'Horário de Brasília' }),
      P('button', { label: 'Acessar orçamento', url: '[URL_ORCAMENTO]', style: 'Botão', support: '' }),
      P('paragraph', { html: 'Ficamos à disposição para esclarecer qualquer ponto antes do aceite.' }),
      P('signature', { closing: 'Atenciosamente,', name: '[Nome do remetente]', role: '[Cargo]', phone: '[+55 00 0000-0000]' }),
    ],
  },
  evento: {
    headerLabel: "Convite", headerTitle: "", headerHighlight: "",
    name: 'Convite para evento/webinar', subject: 'Convite: [nome do evento]', preheader: '[dd/mm/aaaa], [10h], [local ou online]. Confirme a sua presença.',
    blocks: [
      P('hero', { title: '[Nome do evento]', lead: 'Convidamos você para [descrição curta do encontro e do tema], com a participação de [palestrantes].', btnLabel: 'Confirmar presença', btnUrl: '[URL_INSCRICAO]', support: 'Inscrições até [dd/mm/aaaa]', imgUrl: '', imgAlt: '' }),
      P('highlight', { label: 'Data e horário', value: '[dd/mm/aaaa], [10h]', note: 'Horário de Brasília. [Local ou link de acesso]' }),
      P('numlist', { title: 'Programação', items: [
        { title: '[10h] Abertura', desc: '[Nome], [cargo]' },
        { title: '[10h20] [Tema da apresentação]', desc: '[Nome], [cargo]' },
        { title: '[11h] Perguntas e encerramento', desc: 'Mediação de [Nome]' },
      ] }),
      P('panel', { title: 'Dúvidas sobre o evento', text: 'Fale com a organização pelo e-mail [eventos@dominio.com.br].', btnLabel: '', btnUrl: '' }),
    ],
  },
  relatorio: {
    headerLabel: "Relatório de mercado", headerTitle: "Relatório de mercado,", headerHighlight: "[mês] de 2026",
    name: 'Relatório de mercado', subject: 'Relatório de mercado, [mês] de 2026', preheader: 'Preços, consumo e perspectivas para o próximo trimestre.',
    blocks: [
      P('paragraph', { html: 'Prezados, segue o relatório mensal da {marca} com a análise de preços, consumo e perspectivas para o próximo trimestre.' }),
      P('highlight', { label: 'Preço médio no mês', value: 'R$ [000,00]/MWh', note: '[Variação de 0% em relação ao mês anterior]' }),
      P('numlist', { title: 'Principais pontos', items: [
        { title: '[Ponto 1]', desc: '[Explicação em uma ou duas linhas.]' },
        { title: '[Ponto 2]', desc: '[Explicação em uma ou duas linhas.]' },
        { title: '[Ponto 3]', desc: '[Explicação em uma ou duas linhas.]' },
      ] }),
      P('button', { label: 'Baixar relatório completo', url: '[URL_RELATORIO]', style: 'Botão', support: 'PDF, [0] páginas' }),
      P('signature', { closing: 'Atenciosamente,', name: 'Mesa de operações', role: '', phone: '' }),
    ],
  },
  boasvindas: {
    headerLabel: "Boas-vindas", headerTitle: "", headerHighlight: "",
    name: 'Boas-vindas a cliente', subject: 'Boas-vindas à {marca}', preheader: 'Os próximos passos e o contato da sua equipe de atendimento.',
    blocks: [
      P('hero', { title: 'Boas-vindas à {marca}', lead: 'Prezado(a) [Nome], a partir de agora a [Empresa] conta com uma equipe dedicada ao acompanhamento do contrato.', btnLabel: 'Acessar área do cliente', btnUrl: '[URL_AREA_CLIENTE]', support: '', imgUrl: '', imgAlt: '' }),
      P('numlist', { title: 'Próximos passos', items: [
        { title: 'Envio da documentação', desc: 'Contrato social, procuração e dados de faturamento.' },
        { title: 'Reunião de início', desc: 'Alinhamento de cronograma e responsáveis.' },
        { title: 'Primeiro relatório', desc: 'Entregue até o 5º dia útil do mês seguinte.' },
      ] }),
      P('panel', { title: 'Sua equipe de atendimento', text: '[Nome do gestor da conta], [telefone], [e-mail]', btnLabel: 'Falar com a equipe', btnUrl: '[URL_CONTATO]' }),
      P('signature', { closing: 'Atenciosamente,', name: '[Nome do remetente]', role: '[Cargo]', phone: '' }),
    ],
  },
  comunicado: {
    headerLabel: "Comunicado", headerTitle: "[Título do comunicado]", headerHighlight: "",
    name: 'Comunicado institucional', subject: 'Comunicado {marca}: [assunto]', preheader: '[Resumo do comunicado em uma frase.]',
    blocks: [
      P('paragraph', { html: 'Prezados,' }),
      P('paragraph', { html: '[Texto do comunicado. Informe o que muda, a partir de quando e o que o leitor precisa fazer.]' }),
      P('paragraph', { html: '[Parágrafo complementar, se necessário.]' }),
      P('signature', { closing: 'Atenciosamente,', name: 'Diretoria {marca}', role: '', phone: '' }),
    ],
  },
};
const PRESET_ORDER = ['blank', 'newsletter', 'prospeccao', 'proposta', 'evento', 'relatorio', 'boasvindas', 'comunicado'];

export { PRESETS, PRESET_ORDER };
