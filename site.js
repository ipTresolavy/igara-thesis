'use strict';

const portuguese = {
  "skip": "Ir para o conteúdo",
  "navigation": "Seções da página",
  "thesisTitle": "Avaliação de linguagens específicas de domínio para a geração de plataformas virtuais e modelos de simulação",
  "supervision": "Orientadores:",
  "introductionTitle": "Introdução",
  "objectivesTitle": "Objetivos",
  "solutionTitle": "Solução",
  "resultsTitle": "Resultados",
  "introduction1": "As especificações de periféricos de hardware costumam usar documentos em linguagem natural. Engenheiros interpretam essas descrições e implementam manualmente modelos executáveis, como plataformas virtuais.",
  "introduction2": "Descrições ambíguas podem levar a interpretações diferentes da intenção original. Além disso, alterações na especificação precisam ser aplicadas manualmente e de forma consistente em todos os documentos relacionados para evitar inconsistências.",
  "introduction3": "A engenharia de sistemas baseada em modelos oferece uma abordagem alternativa de especificação que utiliza modelos com sintaxe e semântica bem definidas. Esta dissertação desenvolve e avalia uma abordagem desse tipo para um periférico de hardware e demonstra a geração de modelos executáveis em SystemC com modelagem em nível de transação (TLM) e em SystemVerilog.",
  "objectives1": "Desenvolver e avaliar um método de especificação de periféricos de hardware baseado em modelos, utilizando a Systems Modeling Language (SysML) v2 e o SystemRDL.",
  "objectives2": "Gerar modelos executáveis em SystemC/TLM e SystemVerilog, juntamente com programas de verificação, e avaliar as vantagens e limitações por meio de um estudo de caso de um periférico.",
  "solution1": "A especificação separa Application (Comportamento), Platform (Recursos) e Mapping (Mapeamento). A Application descreve comportamento, armazenamento e comunicação. A Platform descreve recursos e interconexões. O Mapping aloca os elementos da Application aos recursos da Platform.",
  "solution2": "O SystemRDL fornece endereços de registradores, campos de bits, permissões de acesso e valores de reinicialização. Os casos de verificação descrevem interações com o periférico e seus resultados esperados.",
  "solution3": "O IGARA interpreta essas descrições em conjunto e gera modelos executáveis em SystemC/TLM e SystemVerilog, programas executáveis de verificação e suporte à compilação. Os modelos SystemC/TLM utilizam uma biblioteca própria de execução em SystemC para as construções de comportamento.",
  "solution4": "O fluxo abaixo apresenta essas entradas, descrições e os artefatos gerados.",
  "openDiagram": "Abrir o diagrama do fluxo de geração em tamanho completo",
  "workflowAlt": "Entradas em SysML v2 e SystemRDL descrevem Behavior, Mapping e Resources. O IGARA gera modelos executáveis e testes. Os elementos cinza representam a entrada IP-XACT e a geração de documentação propostas como trabalho futuro.",
  "workflowCaption": "Especificação do periférico e geração de artefatos.",
  "viewDiagram": "Ver o diagrama em tamanho completo",
  "results1": "O ARM PrimeCell PL011 é um transmissor/receptor assíncrono universal (UART) para comunicação serial assíncrona. O acesso a registradores mapeados em memória, a recepção e a transmissão concorrentes, as filas, as interrupções e a temporização o tornam adequado como estudo de caso.",
  "results2": "Seu modelo SystemC/TLM gerado foi integrado à ARMv8 Virtual Platform (AVP64) por meio de um adaptador para a Virtual Components Modeling Library (VCML). Todas as dez execuções de inicialização do Linux chegaram ao prompt de login. As medições não estabeleceram uma diferença no tempo de inicialização em relação à implementação manual em VCML.",
  "results3": "Todos os 80 casos de verificação gerados foram aprovados e exercitaram todos os 275 alvos registrados de cobertura do modelo. Essas observações abrangem os alvos instrumentados.",
  "results4": "Em onze trechos correspondentes de especificação, SysML v2 e SystemRDL utilizaram 25,3% menos símbolos lexicais com identificadores normalizados que os respectivos trechos do manual. A normalização de identificadores significa que essa métrica conta palavras, números e pontuação e divide identificadores compostos em suas subpalavras individuais.",
  "results5": "A implementação SystemC/TLM gerada contém mais código-fonte que a implementação manual em VCML e requer aproximadamente 1,27 vez o tempo de processamento no computador hospedeiro por byte recebido dessa implementação, sob recepção sincronizada.",
  "results6": "Trabalhos futuros devem melhorar o desempenho da biblioteca de execução e a ordenação pelo tempo efetivo, além de avaliar outros periféricos.",
  "materialsTitle": "Materiais",
  "materialsIntro": "Os documentos abaixo estão em inglês.",
  "posterDownload": "Pôster (PDF)",
  "pressDownload": "Press release (PDF)",
  "slidesDownload": "Apresentação (PDF)",
  "backTop": "Voltar ao início",
  "openFigure": "Abrir a figura em tamanho completo",
  "viewFigure": "Ver a figura em tamanho completo",
  "runtimeAlt": "Exemplo de um modelo SystemC/TLM gerado. Instâncias de componentes contêm filas, temporizadores, registradores e fragmentos de máquinas de estados com programas, registrados em uma única PSM coordenada e escalonada pelo núcleo do SystemC.",
  "runtimeCaption": "Uma possível organização da biblioteca de execução de um modelo SystemC/TLM gerado. PSM: program-state machine.",
  "sizeAlt": "Tamanho agregado da especificação baseada em modelos em relação aos trechos correspondentes do manual de referência técnica: bytes UTF-8, 72,0%; símbolos lexicais, 63,3%; símbolos lexicais com identificadores normalizados, 74,7%. Cada métrica do manual corresponde a 100%.",
  "sizeCaption": "Tamanho agregado da especificação baseada em modelos em relação aos trechos correspondentes do manual de referência técnica (TRM), com cada métrica do manual fixada em 100%.",
  "costAlt": "Mediana do tempo de processamento no computador hospedeiro por byte recebido sob recepção sincronizada: VCML manual, 1031,2 nanossegundos por byte; modelo IGARA gerado em SystemC/TLM, 1316,3 nanossegundos por byte.",
  "costCaption": "Mediana do tempo de processamento no computador hospedeiro por byte recebido sob recepção sincronizada de um byte por vez, em nanossegundos por byte, para as implementações manual em VCML e gerada pelo IGARA em SystemC/TLM."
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
      else node.textContent = value;
    });
  }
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
