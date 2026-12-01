'use strict';

const portuguese = {
  skip: 'Ir para o conteúdo',
  navigation: 'Navegação principal',
  navResearch: 'Pesquisa', navMethod: 'Método', navResults: 'Resultados', navMaterials: 'Materiais',
  heroEyebrow: 'Dissertação de mestrado · Modelagem de hardware',
  heroTitle: 'Da especificação de periféricos a modelos executáveis.',
  heroDescription: 'O IGARA combina SysML v2 e SystemRDL para gerar modelos em SystemC/TLM e SystemVerilog, além de programas executáveis de verificação.',
  explore: 'Conheça o método', download: 'Baixe os materiais',
  noteEyebrow: 'A questão de pesquisa',
  noteTitle: 'A especificação também pode orientar a implementação?',
  noteBody: 'O comportamento, os recursos, a interface de registradores e os casos de verificação de um periférico tornam-se entradas de um processo comum de geração.',
  noteOutput: 'Modelos executáveis',
  researchEyebrow: 'A dissertação', researchTitle: 'Uma especificação que vai além.',
  researchP1: 'As especificações de periféricos de hardware costumam usar documentos em linguagem natural. Engenheiros interpretam essas descrições e implementam manualmente modelos executáveis, como plataformas virtuais.',
  researchP2: 'A ambiguidade pode levar a interpretações diferentes da intenção original. Além disso, alterações precisam ser aplicadas de forma consistente à especificação e às suas implementações.',
  researchP3: 'Este trabalho investiga uma alternativa baseada em modelos: descrições com sintaxe e semântica bem definidas especificam um periférico e permitem gerar artefatos executáveis.',
  formalTitleLabel: 'Título da dissertação', authorLabel: 'Autor', supervisionLabel: 'Orientadores',
  methodEyebrow: 'A abordagem', methodTitle: 'Descreva uma vez. Gere em conjunto.',
  methodIntro: 'Application, Platform e Mapping separam o comportamento do periférico dos recursos que o executam.',
  openDiagram: 'Abrir o diagrama completo do fluxo de geração',
  workflowAlt: 'Entradas em SysML v2 e SystemRDL descrevem Behavior, Mapping e Resources. O IGARA gera modelos executáveis e testes. Elementos cinza representam a entrada IP-XACT e a geração de documentação propostas como trabalho futuro.',
  workflowCaption: 'Fluxo da apresentação da dissertação. Os elementos cinza indicam sugestões de trabalho futuro. Figura original em inglês; selecione-a para abrir o diagrama em tamanho completo.',
  applicationLabel: 'Application · Comportamento', applicationTitle: 'Especifique o comportamento do periférico.',
  applicationBody: 'Descreva comportamento, armazenamento e comunicação com uma biblioteca baseada na Systems Modeling Language (SysML) v2.',
  platformLabel: 'Platform · Recursos', platformTitle: 'Descreva recursos e interconexões.',
  platformBody: 'A Platform fornece os recursos aos quais os elementos da Application são alocados pelo Mapping. O SystemRDL fornece endereços de registradores, campos de bits, permissões de acesso e valores de reinicialização.',
  generationTitle: 'Gere modelos e verificações executáveis.',
  generationBody: 'O IGARA interpreta essas descrições e gera modelos SystemC com modelagem em nível de transação (TLM), modelos SystemVerilog, programas de verificação e suporte à compilação. Os modelos SystemC/TLM usam uma biblioteca própria de execução em SystemC para as construções de comportamento.',
  caseEyebrow: 'O estudo de caso',
  caseBody: 'O PL011 é um transmissor/receptor assíncrono universal (UART) para comunicação serial assíncrona. O acesso a registradores mapeados em memória, a recepção e a transmissão concorrentes, as filas, as interrupções e a temporização o tornam adequado como estudo de caso.',
  integrationBody: 'O modelo SystemC/TLM gerado foi integrado à ARMv8 Virtual Platform (AVP64) por meio de um adaptador para a Virtual Components Modeling Library (VCML).',
  caseTopics: 'Características do estudo de caso', topicRegisters: 'Registradores mapeados em memória', topicConcurrency: 'Comportamento concorrente', topicTiming: 'Temporização', topicVerification: 'Verificação executável',
  resultsEyebrow: 'Avaliação', resultsTitle: 'Da especificação a um sistema em execução.',
  resultsIntro: 'Os resultados apresentados correspondem ao estudo de caso do PL011 em SystemC/TLM.',
  bootLabel: 'Inicializações do Linux que chegaram ao login',
  bootDetail: 'As medições não estabeleceram uma diferença no tempo de inicialização em relação à implementação manual em VCML.',
  checksLabel: 'Casos de verificação gerados aprovados',
  checksDetail: 'A suíte gerada exercitou todos os 275 alvos registrados de cobertura do modelo.',
  symbolsLabel: 'Menos símbolos lexicais com identificadores normalizados', symbolsValue: '25,3%',
  symbolsDetail: 'Em onze trechos correspondentes de especificação, em comparação com os respectivos trechos do manual.',
  metricTitle: 'O significado da métrica de tamanho',
  metricBody: 'A contagem com identificadores normalizados considera palavras, números e pontuação e divide identificadores compostos em suas subpalavras individuais.',
  tradeoffTitle: 'O custo de execução',
  tradeoffBody: 'A implementação SystemC/TLM gerada contém mais código-fonte que a implementação manual em VCML e requer aproximadamente 1,27 vez o tempo de processamento no computador hospedeiro por byte recebido, sob recepção sincronizada.',
  materialsEyebrow: 'Leia e explore', materialsTitle: 'Materiais do projeto.',
  materialsIntro: 'Baixe a apresentação, o pôster e o press release. Os documentos estão em inglês.',
  presentationType: 'Slides', presentationTitle: 'Apresentação da dissertação',
  presentationDescription: 'A questão de pesquisa, o método de especificação, o fluxo de geração e a avaliação.',
  posterType: 'Pôster', posterTitle: 'A pesquisa em uma página',
  posterDescription: 'A motivação, a abordagem, o estudo de caso do PL011 e os principais resultados.',
  pressType: 'Press release', pressTitle: 'Uma breve introdução ao IGARA',
  pressDescription: 'Uma visão concisa do projeto e dos resultados demonstrados.',
  repository: 'Repositório da implementação', repositoryNote: ' — o acesso ao repositório é restrito no momento.',
  footerDescription: 'Especificação de periféricos de hardware baseada em modelos.', backTop: 'Voltar ao início'
};

const english = {};
const attributes = { 'data-i18n': null, 'data-i18n-alt': 'alt', 'data-i18n-aria': 'aria-label' };
for (const [selector, attribute] of Object.entries(attributes)) {
  document.querySelectorAll(`[${selector}]`).forEach(node => {
    english[node.getAttribute(selector)] = attribute ? node.getAttribute(attribute) : node.textContent.trim();
  });
}

function setLanguage(language, updateUrl = true) {
  const selected = language === 'pt' ? 'pt' : 'en';
  const dictionary = selected === 'pt' ? portuguese : english;
  document.documentElement.lang = selected === 'pt' ? 'pt-BR' : 'en';
  for (const [selector, attribute] of Object.entries(attributes)) {
    document.querySelectorAll(`[${selector}]`).forEach(node => {
      const key = node.getAttribute(selector);
      const value = dictionary[key] ?? english[key];
      if (attribute) node.setAttribute(attribute, value);
      else if (key === 'symbolsValue') {
        node.textContent = selected === 'pt' ? '25,3' : '25.3';
        const unit = document.createElement('span');
        unit.textContent = '%'; node.append(unit);
      } else node.textContent = value;
    });
  }
  document.querySelectorAll('[data-portuguese-only]').forEach(node => { node.hidden = selected !== 'pt'; });
  document.querySelectorAll('[data-language]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.language === selected));
  });
  document.querySelector('meta[name="description"]').content = selected === 'pt'
    ? 'IGARA: especificação de periféricos de hardware com SysML v2 e SystemRDL e geração de modelos SystemC/TLM e SystemVerilog. Dissertação de Igor Pontes Tresolavy.'
    : 'IGARA: model-based hardware peripheral specification with SysML v2 and SystemRDL, generating SystemC/TLM and SystemVerilog models. A thesis by Igor Pontes Tresolavy.';
  try { localStorage.setItem('igara.site.language', selected); } catch { /* The site also works without storage. */ }
  if (updateUrl) {
    const url = new URL(location.href); url.searchParams.set('lang', selected);
    history.replaceState(null, '', url);
  }
}

document.querySelectorAll('[data-language]').forEach(button => {
  button.addEventListener('click', () => setLanguage(button.dataset.language));
});
const requested = new URLSearchParams(location.search).get('lang');
let stored;
try { stored = localStorage.getItem('igara.site.language'); } catch { /* English remains the default. */ }
setLanguage(requested || stored || 'en', false);
window.addEventListener('popstate', () => setLanguage(new URLSearchParams(location.search).get('lang') || 'en', false));
