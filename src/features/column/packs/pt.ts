import type { LangPack } from '../types';
import { demoNums } from './util';

const n = demoNums('pt');

/** Português (Brasil). Os dados se limitam ao que dizem as fontes citadas; os exemplos usam ienes (¥) e arredondam para cima a ¥100. */
export const PACK: LangPack = {
  ui: {
    brand: 'Kanji Warikan', crumbHome: 'Kanji Warikan', crumbCol: 'Artigos', crumbLabel: 'Caminho de navegação',
    tips: 'Bom saber', faq: 'Perguntas frequentes', src: 'Fontes', more: 'Artigos relacionados', use: 'Abrir a calculadora', all: 'Todos os artigos', read: 'Ler o artigo',
    checked: (d) => `Verificado em ${d}. Valores e regras podem mudar. Para questões fiscais ou jurídicas, consulte também um especialista ou uma fonte oficial. Os diagramas foram feitos para este site.`,
    idxTitle: 'Guias para quem organiza eventos', idxDesc: 'Guias para organizadores: divisão escalonada da conta, multiplicadores para os chefes, como se paga em diferentes países, a origem de «going Dutch» e mais. Com fontes.',
    idxLead: 'As fontes estão no fim de cada artigo. São exemplos, não regras: decidam juntos no grupo. Os exemplos usam ienes japoneses (¥) porque o site nasceu no Japão.',
    faqTitle: 'Perguntas frequentes: dividir a conta e cobrar', faqDesc: 'Respostas para perguntas comuns sobre dividir a conta, cobrar o dinheiro e arredondar, além de como usar o Kanji Warikan. Com fontes em cada artigo.',
    faqLead: 'Perguntas comuns de quem organiza sobre dividir a conta e cobrar. Os detalhes estão em cada artigo.', faqTool: 'Sobre esta ferramenta', faqBy: 'Perguntas de cada artigo',
    related: 'Relacionados', footer: 'Artigos e perguntas frequentes',
  },
  toolFaq: [
    { q: 'O Kanji Warikan é gratuito?', a: 'Sim, é gratuito.' },
    { q: 'O que ele calcula?', a: 'Calcula a divisão escalonada da conta, em que cada pessoa paga um valor diferente. Aceita desconto para o organizador e arredondamento para cima na unidade que você escolher.' },
    { q: 'Posso usar o resultado como está?', a: 'É só um exemplo de como dividir. Combinem em grupo o desconto e o que fazer com o dinheiro que sobrar.' },
  ],
  links: [['keisha-warikan', 'Como dividir a conta de forma escalonada'], ['kanji-shukin-tips', 'Cinco dicas para cobrar melhor'], ['kaihi-takasugi', 'Como saber se o valor está alto demais'], ['sekai-warikan', 'Como se paga no mundo']],
  dict: {
    warnMore: 'Como saber se o valor está alto demais',
    nav: { guide: 'Como usar', calc: 'Como funciona' },
    guidePage: {
      title: 'Como usar | Kanji Warikan', description: 'Guia passo a passo da calculadora para organizadores, explicado na tela real.',
      h1: 'Como usar', lead: 'A caixa vermelha mostra onde cada passo se aplica. Toque em qualquer área ou aperte «Próximo» para percorrê-los.',
      pins: ['Digite o custo total. «Arredondar para» define a unidade em que os valores são arredondados.', 'Informe o total de pessoas (com os organizadores) e o número de organizadores com + e −.', 'Escolha o excedente que os organizadores querem: por organizador ou para todos os organizadores juntos.', 'Escolha um desconto para o organizador: 30%, metade, grátis ou a porcentagem que quiser. Toque de novo para remover.', 'Aperte «Calcular» para ver o resultado.', 'Veja quanto paga cada convidado e cada organizador, o total arrecadado e o excedente. Valores altos mostram um pequeno aviso.'],
      tryIt: 'Abrir a calculadora', done: '✓ Esses são todos os passos', nav: ['Passo ', '◀ Voltar', 'Próximo ▶'],
    },
    calcPage: {
      title: 'Como funciona | Kanji Warikan', description: 'Como o Kanji Warikan decide quanto cada pessoa paga, explicado com diagramas e um exemplo.',
      h1: 'Como funciona', lead: 'Procuramos o menor valor por convidado que arrecada o necessário.',
      stepsH: 'Quatro passos',
      steps: ['Definir o valor necessário\ncusto + excedente desejado', 'Aumentar o valor do convidado\numa unidade de arredondamento por vez', 'Achar o valor do organizador\nvalor do convidado × (1 − desconto)\narredondado para baixo', 'Ficar com o primeiro valor\nque arrecada o suficiente'],
      legend: { cost: 'Custo', profit: 'Excedente', guest: 'Valor do convidado', org: 'Valor do organizador' },
      exH: 'Exemplo', exIntro: `Custo ${n.E}, 10 pessoas (1 organizador), organizador grátis, excedente ${n.P}`,
      barCaption: 'Total arrecadado = custo + excedente',
      exRows: [`Necessário: ${n.E} + ${n.P} = ${n.need}`, `9 convidados × ${n.prev} = ${n.prevSum} → não chega`, `9 convidados × ${n.g} = ${n.gSum} → chega!`, `O organizador paga ${n.f(0)}. Excedente = ${n.gSum} − ${n.E} = ${n.profit}`],
      noteH: 'Bom saber', notes: ['Nunca vai faltar dinheiro para cobrir o custo.', 'Como os valores são arredondados para a unidade escolhida, o excedente pode ficar um pouco acima do que você informou.'],
    },
  },
  fig: {
    keisha: ['Gráfico de barras de 10 pessoas: 2 organizadores pagam ¥1.700 cada e os outros 8 pagam ¥3.400 cada.', '¥30.000 para 10 pessoas, com 2 organizadores pela metade do preço (arredondado para cima a ¥100).', 'Valor por pessoa (¥30.000 / 10 pessoas)', 'Org.', '2 organizadores = metade / os outros 8 = igual'],
    shukin: ['Dividir ¥10.000 entre 3 pessoas: arredondando para baixo dá ¥3.333 (falta ¥1); arredondando para cima, ¥3.334 (sobram ¥2).', '¥10.000 ÷ 3 = ¥3.333,33… Decidam antes o que fazer com a fração.', '¥10.000 ÷ 3 pessoas: a fração', 'Para baixo', '¥3.333 × 3', '= ¥9.999 (falta ¥1)', '→ o organizador cobre ¥1', 'Para cima', '¥3.334 × 3', '= ¥10.002 (sobram ¥2)', '→ fica / próxima vez'],
    joshi: ['Pesquisa sobre como se paga a conta de confraternizações de empresa: dividida igualmente 37%, paga a empresa 27%, paga o mais velho 21%.', 'Como se paga uma confraternização de empresa (uma pesquisa da Basement Ups; o artigo não informa a data).', 'Como se paga uma confraternização de empresa?', 'Dividida igualmente', 'Paga a empresa', 'Paga o mais velho'],
    world: ['Como quatro países lidam com a conta. Coreia: costuma pagar quem tem mais posição. China: paga o anfitrião. Alemanha: a gorjeta é opcional e é comum arredondar. EUA: a gorjeta é somada à conta.', 'Varia conforme o país, a geração e a ocasião. São apenas tendências.', 'Coreia', 'Pagam os mais velhos / anfitriões', 'Os jovens dividem mais', 'China', 'Costuma pagar o anfitrião', 'Dividir: entre amigos próximos', 'Alemanha', 'A gorjeta é opcional', 'É comum arredondar', 'EUA', 'A gorjeta é somada à conta', 'Confira se já está incluída'],
    dutch: ['Duas teorias comparadas. Não se encontrou prova da teoria do insulto das guerras anglo-holandesas; considera-se mais provável uma origem na gíria americana do século XIX.', '«Dutch treat» aparece pela primeira vez em 1873 e «go Dutch» em 1914.', 'A história popular', 'Um insulto das', 'guerras anglo-holandesas', '→ sem provas', 'A visão mais provável', 'Gíria americana do século XIX', 'Primeira vez num jornal de 1873', '→ discute-se o que «Dutch» significa'],
    history: ['Linha do tempo: «kakushutsu» no fim do período Muromachi, «warimae» em 1737, «warimae kanjo» em 1867, «warikan» em 1925.', 'Os anos são os exemplos mais antigos confirmados em um grande dicionário japonês; não são necessariamente o momento em que a palavra começou a ser usada.', 'séc. XVI', 'kakushutsu', '1737', 'warimae', '1867', 'warimae kanjo', '1925', 'warikan', '«Warikan» é a forma abreviada de «warimae kanjo»'],
    nomanai: ['Três jeitos: todos pagam o mesmo, quem não bebe paga um pouco menos, ou as bebidas são cobradas à parte.', 'Não há uma única resposta certa. Decidam antes e escrevam no convite.', 'Todos iguais', 'Simples', 'mas pode gerar reclamação', 'Mais barato para quem não bebe', '¥500–1.000 a menos', 'Avise com antecedência', 'Bebidas à parte', 'Cada um paga o que bebe', 'Dá mais trabalho'],
    alcohol: ['Exemplos de álcool puro: 500 ml de cerveja a 5% são 20 g, 350 ml de chuhai a 7% são 19,6 g, 500 ml de chuhai a 7% são 28 g e um go (180 ml) de saquê a 15% são 21,6 g.', 'Fórmula: volume (ml) × teor alcoólico ÷ 100 × 0,8. O teor varia conforme o produto.', 'Álcool puro em bebidas comuns', 'Cerveja 5% 500 ml', 'Lata de chuhai 7% 350 ml', 'Lata de chuhai 7% 500 ml', 'Saquê 15% 1 go (180 ml)'],
  },
  extra: {
    'keisha-warikan#1': ['Os quatro passos de uma divisão escalonada.', 'Os passos são sempre os mesmos. Se o número de pessoas mudar, é só refazê-los em ordem.', 'Como calcular', 'Definir o custo total', 'Decidir o desconto do organizador', 'Dividir a diferença entre os demais', 'Arredondar para cima a ¥100 para evitar troco'],
    'keisha-warikan#2': ['Exemplo: ¥30.000, 10 pessoas, 2 organizadores pela metade do preço.', 'Os outros 8 pagam ¥3.400 e os organizadores ¥1.700. Arrecadam-se ¥600 a mais.', 'Exemplo (¥30.000, 10 pessoas)', 'Base: ¥30.000 ÷ 10 = ¥3.000', 'Organizadores pela metade: ¥1.500 × 2 = ¥3.000', 'Resto: ¥30.000 − ¥3.000 = ¥27.000', '¥27.000 ÷ 8 = ¥3.375 → ¥3.400', 'Total: 3.400×8 + 1.700×2 = ¥30.600'],
    'kanji-shukin-tips#1': ['Comparação de jeitos de tratar o resto ao dividir ¥10.000 por três.', 'Os mesmos ¥10.000 deixam uma diferença diferente conforme a regra.', 'Dividir ¥10.000 por três', '¥10.000 ÷ 3 = ¥3.333,33…', 'Para baixo: ¥3.333 × 3 = ¥9.999 (falta ¥1)', 'Para cima: ¥3.334 × 3 = ¥10.002 (sobram ¥2)', 'A ¥100: ¥3.400 × 3 = ¥10.200 (sobram ¥200)'],
    'kanji-shukin-tips#2': ['Um fluxo de cobrança que evita pagar por todos.', 'Anuncie primeiro o valor e guarde um registro para não haver problemas depois.', 'Um fluxo que evita pagar por todos', 'Ao reservar, pergunte se dá para dividir a conta', 'Anuncie antes o valor e como pagar', 'Cobre no dia ou antecipadamente', 'Anote quem pagou quanto'],
    'joshi-futan#1': ['Pesquisa sobre como se paga a conta de confraternizações de empresa: dividida igualmente 37%, paga a empresa 27%, pagam os mais velhos 21%.', 'Pesquisa da Basement Ups (segundo o artigo citado).', 'Quem paga as confraternizações de empresa?', 'Conta dividida', 'Paga a empresa', 'Pagam os mais velhos'],
    'joshi-futan#2': ['Exemplo com multiplicadores: chefes ×1,5, juniores ×0,8, organizadores ×0,5.', 'Como se divide pela soma dos multiplicadores, os mesmos passos servem para qualquer número de pessoas.', 'Exemplo (¥30.000, 10 pessoas)', 'Soma: 2×1,5 + 6×0,8 + 2×0,5 = 8,8', 'Base: ¥30.000 ÷ 8,8 ≈ ¥3.409', 'Chefes (×1,5) ≈ ¥5.114 → ¥5.200', 'Juniores (×0,8) ≈ ¥2.727 → ¥2.800', 'Organizadores (×0,5) ≈ ¥1.705 → ¥1.800', 'Total: 10.400 + 16.800 + 3.600 = ¥30.800'],
    'sekai-warikan#1': ['Visão geral de como se paga em diferentes países.', 'Apenas tendências gerais. Mesmo dentro de um país, varia conforme a geração e a situação.', 'Como costuma ser o pagamento', 'Coreia: pagam os mais velhos ou o anfitrião (os jovens também dividem)', 'China: paga quem convida (o anfitrião)', 'Alemanha: gorjeta opcional; arredonda-se a conta', 'EUA: a gorjeta é somada à refeição'],
    'sekai-warikan#2': ['Exemplo: dividir por quatro uma conta dos EUA com gorjeta.', 'Os 18% de gorjeta são só um exemplo; as taxas reais variam conforme o lugar.', 'Dividir com gorjeta (4 pessoas, $100)', 'Refeição: $100', 'Gorjeta (p. ex. 18%): $100 × 0,18 = $18', 'Total: $100 + $18 = $118', 'Por pessoa: $118 ÷ 4 = $29,50'],
    'going-dutch#1': ['Linha do tempo da expressão «Dutch».', 'A teoria das guerras do século XVII é uma história popular sem provas.', 'Linha do tempo de «Dutch»', 'Séc. XVII: das guerras anglo-holandesas? (sem provas)', '1873: primeiro «Dutch treat» (jornal dos EUA)', '1914: registra-se «go Dutch»', 'Hoje: «split the bill» também é comum'],
    'warikan-rekishi#1': ['Anos desde o primeiro registro de cada palavra até 2026.', 'Contados a partir do ano de primeiro uso segundo o dicionário; as palavras podem ser mais antigas.', 'Quantos anos têm as palavras (até 2026)', 'Warimae: 2026 − 1737 = 289 anos', 'Warimae-kanjō: 2026 − 1867 = 159 anos', 'Warikan: 2026 − 1925 = 101 anos'],
    'nomanai-hito#1': ['Exemplo: ¥1.000 a menos para quem não bebe.', 'O desconto é dividido entre quem bebe.', 'Exemplo (menu de ¥5.000, 12 pessoas)', 'Desconto: ¥1.000 × 3 = ¥3.000', 'Extra por pessoa que bebe: ¥3.000 ÷ 9 ≈ ¥333', 'Quem bebe: 5.000 + 333 = ¥5.333 → ¥5.400', 'Quem não bebe: 5.000 − 1.000 = ¥4.000', 'Total: 5.400×9 + 4.000×3 = ¥60.600'],
    'jun-arukoru#1': ['Álcool puro calculado com a fórmula.', 'Fórmula: ml × teor (%) ÷ 100 × 0,8. Confira o teor no rótulo.', 'Usando a fórmula', 'Cerveja 5% 500 ml: 500×5÷100×0,8 = 20 g', 'Chuhai 7% 350 ml: 350×7÷100×0,8 = 19,6 g', 'Chuhai 7% 500 ml: 500×7÷100×0,8 = 28 g', 'Saquê 15% 180 ml: 180×15÷100×0,8 = 21,6 g'],
    'jun-arukoru#2': ['Preparativos para quem não bebe participar com tranquilidade.', 'O primeiro é não pressionar ninguém a beber.', 'Deixar quem não bebe à vontade', 'Escreva «há bebidas sem álcool» no convite', 'Ao sentar, pergunte primeiro o que cada um quer beber', 'Não pressione nem sirva bebida aos outros', 'Defina antes um desconto para quem não bebe'],
    'kousei-haibun#0': ['Exemplo de D’Hondt: 6 cadeiras entre 4 partidos.', 'Divida os votos por 1, 2, 3… e escolha os 6 maiores resultados.', 'Exemplo de D’Hondt (6 cadeiras)', 'A 10.000: 10.000 / 5.000 / 3.333 / 2.500 → 4 cadeiras', 'B 4.500: 4.500 / (2.250) → 1 cadeira', 'C 3.000: 3.000 / (1.500) → 1 cadeira', 'D 1.000: (1.000) → 0 cadeiras', 'Os seis maiores: 10.000, 5.000, 4.500, 3.333, 3.000, 2.500'],
    'kousei-haibun#1': ['Passos do método D’Hondt.', 'Seguindo os passos, qualquer pessoa chega ao mesmo resultado.', 'D’Hondt em quatro passos', 'Divida o número de cada grupo por 1, 2, 3…', 'Ordene todos os resultados do maior ao menor', 'Pegue, de cima, tantos quantos houver para distribuir', 'A quantidade de cada grupo é a sua parte'],
    'kousei-haibun#2': ['Exemplo: 10 prêmios para 3 departamentos (12, 7 e 3 pessoas).', 'Aqui tanto o D’Hondt quanto o maior resto dão 6, 3 e 1.', '10 prêmios (A 12, B 7, C 3 pessoas)', 'D’Hondt A: 12, 6, 4, 3, 2,4, 2 → 6', 'D’Hondt B: 7, 3,5, 2,33 → 3 / C: 3 → 1', 'Maior resto: 22 ÷ 10 = 2,2 pessoas por prêmio', 'A 5,45 / B 3,18 / C 1,36 → 5, 3, 1', 'O último prêmio para A (maior fração, ,45) → 6, 3, 1'],
    'kaihi-takasugi#0': ['Comparação de quantas vezes o preço base cada convidado paga conforme o excedente muda.', 'Exemplo: ¥30.000, 10 pessoas (1 organizador). O aviso aparece a partir de 1,2.', 'Quantas vezes o preço base?', 'Todos iguais', 'Org. grátis, excedente ¥0', 'Org. grátis, excedente ¥3.000', 'Org. grátis, excedente ¥6.000'],
    'kaihi-takasugi#1': ['Exemplo de preço base e múltiplo.', 'Com ¥3.000 de excedente, os convidados pagam cerca de 1,23 vez o preço base.', 'Exemplo (¥30.000, 10 pessoas, organizador grátis)', 'Preço base: 30.000 ÷ 10 = ¥3.000', 'Excedente de ¥3.000: dividir ¥33.000 por 9', '33.000 ÷ 9 = ¥3.667 → ¥3.700', 'Múltiplo: 3.700 ÷ 3.000 ≈ 1,23', 'Passa de 1,2, então aparece um aviso'],
    'kaihi-takasugi#2': ['O que escrever no convite.', 'As pessoas aceitam melhor um valor quando sabem o motivo.', 'O que escrever no convite', 'Informe o custo total e o número de pessoas', 'Mencione o desconto do organizador, se houver', 'Mencione a unidade de arredondamento (p. ex. ¥100)', 'Se houver excedente, diga para que serve'],
  },
  articles: [
    {
      slug: 'keisha-warikan',
      title: 'Como dividir a conta de forma escalonada: desconto do organizador e arredondamento, com exemplos',
      description: 'O que é a divisão escalonada («keisha warikan»), como calculá-la passo a passo com números reais, o que fazer com a sobra do arredondamento e quão antiga é a palavra «warikan».',
      lead: 'Na divisão escalonada, cada pessoa paga um valor diferente. A forma mais comum é dar um desconto ao organizador (o «kanji»).',
      sections: [
        { h: 'O que é a divisão escalonada?', p: [
          'Na divisão comum, todos pagam o mesmo. Na divisão escalonada, o valor depende do papel ou do cargo. Por exemplo, o organizador que reservou o local e recolheu o dinheiro paga menos.',
          'Não há regra fixa. «O organizador paga metade» ou «o chefe paga 1,5 vez» são casos típicos, mas combinem algo com que todos fiquem à vontade.',
        ] },
        { h: 'Os passos', p: [
          '(1) Definir o custo total. (2) Definir o desconto do organizador. (3) Dividir entre os demais participantes a diferença que esse desconto deixa. (4) Arredondar para cima a ¥100 ou algo parecido, para precisar de pouco troco.',
          'O passo (3) é onde o cálculo à mão costuma dar errado, porque o resultado quase nunca é exato. Uma calculadora evita isso.',
        ] },
        { h: 'Exemplo: ¥30.000, 10 pessoas, 2 organizadores pela metade do preço', p: [
          'O valor base é ¥30.000 ÷ 10 = ¥3.000. Se os 2 organizadores pagam metade (¥1.500), os dois juntos contribuem com apenas ¥3.000. Os outros ¥27.000 precisam ser pagos pelas outras 8 pessoas: ¥3.375 cada uma.',
          'Arredondando para cima a ¥100, as outras 8 pagam ¥3.400 cada e os organizadores ¥1.700 cada (metade, arredondada do mesmo jeito). O total é ¥3.400 × 8 + ¥1.700 × 2 = ¥30.600, ou seja, ¥600 a mais que o custo.',
          'Decidam o que fazer com esses ¥600 antes de cobrar: passar para o próximo evento ou deixar com o organizador.',
        ] },
        { h: 'Pontos de atenção', p: [
          'Avise todos sobre o desconto antes de cobrar, com um motivo curto, e será mais fácil aceitarem.',
          'Se a diferença for grande, algumas pessoas vão achar injusto. Depois do desconto, confira quantas vezes o valor base os demais pagam. O Kanji Warikan mostra essa proporção no resultado.',
        ] },
        { h: 'Nossas contas: quanto a mais os outros pagam se o organizador paga metade ou nada?', p: [
          'Simulamos na calculadora deste site um encontro de ¥4.000 por pessoa (total = ¥4.000 × pessoas) com 1 organizador, arredondando para cima em ¥100.',
          'Com o organizador pagando metade, os outros pagaram ¥4.600 com 4 pessoas (1,15×), ¥4.400 com 6 (1,10×), ¥4.300 com 10 (1,07×) e ¥4.200 com 20 (1,05×). Com o organizador de graça, pagaram ¥5.400 com 4 (1,35×), ¥4.800 com 6 (1,20×), ¥4.500 com 10 (1,13×) e ¥4.300 com 20 (1,07×).',
          'A diferença aparece mesmo nos grupos pequenos. Acima de 10 pessoas, mesmo com o organizador de graça, cada um paga só uns ¥500 a mais.'
        ] },
        { h: 'Nossa regra prática: passou de 1,2×, mude o desconto', p: [
          'Nos números acima, com o organizador de graça os outros chegam a 1,2 vez o valor base quando o grupo tem 6 pessoas ou menos. Nesse ponto, é natural alguém achar que ficou um pouco caro.',
          'Troque o de graça por metade do preço, ou divida o papel de organizador entre 2 pessoas. Decidir olhando o número de «vezes o valor base» que aparece no resultado facilita muito a conversa.'
        ] },
      ],
      tips: [
        { h: '«Warikan» é a forma curta de «warimae kanjo»', p: 'Os dicionários dizem que «warikan» é uma abreviação de «warimae kanjo». Diz-se que os primeiros exemplos confirmados no Nihon Kokugo Daijiten são de 1737 para «warimae», de 1867 para «warimae kanjo» e de 1925 para «warikan». Ou seja, a palavra é anterior à era Showa.' },
        { h: 'Decida quem fica com a sobra antes de ela aparecer', p: 'Quando o arredondamento para cima deixa algumas centenas de ienes, começam as perguntas de «de quem é?». Uma linha no aviso de cobrança — «a sobra fica com o organizador» ou «passa para a próxima vez» — evita discussões.' },
      ],
      faq: [
        { q: 'A partir de quantas pessoas posso fazer uma divisão escalonada?', a: 'A partir de 2 pessoas. Quanto mais pessoas, menor é a parte do desconto que cabe a cada uma.' },
        { q: 'Qual deve ser o tamanho do desconto do organizador?', a: 'Não há regra. Metade ou grátis são exemplos comuns, mas decidam junto com os participantes.' },
        { q: 'O que fazer com o dinheiro que sobra do arredondamento para cima?', a: 'Decida antes de cobrar. Pode passar para o próximo evento ou deixar com o organizador.' },
        { q: 'Dá para calcular uma divisão escalonada com app ou ferramenta online?', a: 'Dá. No Kanji Warikan você informa o custo, o número de pessoas e o desconto do organizador, e ele mostra quanto pagam convidados e organizadores, arredondado em ¥100 ou parecido. Não precisa se cadastrar.' },
      ],
      sources: ['MoneyForward: origem de «warikan» (apresenta os anos de primeira aparição do Nihon Kokugo Daijiten; em japonês)'],
    },
    {
      slug: 'kanji-shukin-tips',
      title: 'Cinco dicas para cobrar com mais facilidade como organizador: arredondamento e pagamento sem dinheiro vivo',
      description: 'Cinco dicas para reduzir frações, troco e adiantamentos do próprio bolso. Inclui as quatro formas de tratar frações e resultados de uma pesquisa sobre pagamento sem dinheiro vivo.',
      lead: 'Cobrar o dinheiro é o que mais preocupa quem organiza. Pequenos hábitos podem aliviar a carga.',
      sections: [
        { h: '1. Defina antes a regra de arredondamento', p: [
          'As frações podem ser tratadas de quatro formas: arredondar para baixo, para cima, o organizador ajustar ou uma divisão escalonada. Dividir ¥10.000 entre 3 pessoas dá ¥3.333,33…: arredondando para baixo (¥3.333) faltam ¥1, e para cima (¥3.334) sobram ¥2.',
          'A diferença é de poucos ienes a algumas centenas, mas decidir antes quem absorve e o que fazer com a sobra deixa a cobrança muito mais fluida.',
        ] },
        { h: '2. Arredonde a ¥100', p: [
          'Arredondar para cima a ¥100 quase elimina o troco a devolver, mas sobram algumas centenas de ienes. Escreva no aviso se a sobra passa para o próximo evento ou fica com o organizador.',
        ] },
        { h: '3. Anuncie o valor com antecedência', p: [
          'Avisando o valor antes do dia, as pessoas podem preparar a carteira. Se a cobrança for sem dinheiro vivo, envie a conta ou o identificador de pagamento junto com o aviso.',
        ] },
        { h: '4. Reduza os adiantamentos', p: [
          'Se o organizador paga tudo adiantado, o peso é grande e ele também corre o risco de o dinheiro não chegar. Em grupos grandes, pergunte ao restaurante na reserva se é possível dividir a conta.',
        ] },
        { h: '5. Deixe o cálculo e o registro com uma ferramenta', p: [
          'Divisões escalonadas e descontos são fáceis de errar à mão. Uma calculadora dá as respostas rápido e certo. Se você guardar na Minha página quem pagou quanto, poderá consultar na próxima vez.',
        ] },
        { h: 'Nossas contas: quanto aumenta a sobra com um arredondamento maior?', p: [
          'Para um grupo de 10, calculamos todos os custos de ¥20.000 a ¥60.000, a cada ¥10 (sem desconto, arredondando para cima). A sobra média foi de ¥45 com unidade de ¥10, ¥495 com ¥100, ¥2.494 com ¥500 e ¥4.994 com ¥1.000.',
          'Com 20 pessoas, a média foi ¥995 com ¥100 e ¥9.994 com ¥1.000. Em geral, a sobra média fica perto de «pessoas × unidade ÷ 2». Arredondar em ¥1.000 facilita o troco, mas a sobra pode chegar perto de ¥10.000, então combine antes para que ela serve.'
        ] },
        { h: 'Um truque: valor terminado em 500 pede uma moeda só de troco', p: [
          'Se o pessoal paga com notas de ¥1.000, ¥3.300 ou ¥4.300 pedem ¥700 de troco: 3 moedas (uma de ¥500 e duas de ¥100). ¥3.400 pede 2. ¥3.500 ou ¥4.500, uma única moeda de ¥500.',
          'Para 10 pessoas, basta separar 10 moedas de ¥500. Se o orçamento tiver alguma folga, arredondar em ¥500 vale a pena.'
        ] },
      ],
      tips: [
        { h: 'Cobrar sem dinheiro vivo ainda é hábito de minoria', p: 'Numa pesquisa da Ateam de 2022 (pessoas com 15 anos ou mais, 645 respostas), 25,4% já tinham usado pagamento sem dinheiro vivo ao entregar o dinheiro a quem recolhia: cerca de 1 em 4. O método mais comum foi a transferência individual pelo PayPay.' },
        { h: 'Os resultados mudam muito conforme quem se pergunta', p: 'Numa pesquisa de 2024 com funcionários da SoftBank, quase 70% dividiam a conta por transferência do PayPay. Já a Forbes JAPAN informou que «mais de 80% ainda pagam em dinheiro vivo». Cada grupo dá resultados diferentes, então não dá para presumir que o seu grupo seja sem dinheiro vivo. Deixe o dinheiro vivo como opção ao cobrar.' },
      ],
      faq: [
        { q: 'É melhor cobrar antes ou no dia?', a: 'Para um grupo grande, cobrar antes por transferência pode ser mais fácil. Para um grupo pequeno, no dia está bom. Escolha conforme o clima do evento.' },
        { q: 'E se alguém não pagar?', a: 'Mantenha a calma e entre em contato individualmente. Mostrar o detalhamento do valor ajuda.' },
        { q: 'Qual é o jeito mais fácil de recolher o valor?', a: 'Avisar o valor antes e receber na entrada, ou pedir que mandem antes por um app de pagamento. Nos dois casos, arredondar em ¥100 ou parecido diminui o troco.' },
      ],
      sources: ['Ateam: pesquisa sobre divisão sem dinheiro vivo (junho de 2022; em japonês)', 'SoftBank News (29 de janeiro de 2024; em japonês)', 'Forbes JAPAN: «Mais de 80% das divisões de conta ainda são em dinheiro vivo» (em japonês)', 'Curythm: como tratar frações, comparação de 4 métodos (em japonês)'],
    },
    {
      slug: 'joshi-futan',
      title: 'Fazer o chefe pagar mais nas confraternizações de trabalho: definir a proporção com multiplicadores',
      description: 'Como decidir quanto a mais um chefe ou colega sênior paga numa confraternização de trabalho usando multiplicadores, com um exemplo e resultados de pesquisas sobre como essas confraternizações são pagas.',
      lead: 'Nas confraternizações de trabalho, chefes e seniores costumam pagar mais. Não há proporção definida, então aqui vão algumas formas de pensar.',
      sections: [
        { h: 'Não há regra fixa', p: [
          'Nenhuma lei ou norma diz quanto a mais um chefe deve pagar. Decidam conforme o costume da empresa e do departamento, o valor e como os participantes se sentem.',
        ] },
        { h: 'Multiplicadores simplificam a conta quando o número de pessoas muda', p: [
          '(1) Defina um valor base. (2) Decida, para cada cargo, quantas vezes o valor base ele paga. (3) Divida o custo pela soma dos multiplicadores. Se o número de pessoas mudar, é só refazer esses três passos.',
          'Exemplo: ¥30.000, 10 pessoas. 2 chefes ×1,5, 6 funcionários juniores ×0,8, 2 organizadores ×0,5. Os multiplicadores somam 2×1,5 + 6×0,8 + 2×0,5 = 8,8. O valor base é ¥30.000 ÷ 8,8 ≈ ¥3.409.',
          'Os chefes pagam cerca de ¥5.114, os juniores cerca de ¥2.727 e os organizadores cerca de ¥1.705. Arredondando para cima a ¥100: chefes ¥5.200, juniores ¥2.800, organizadores ¥1.800. O total é ¥10.400 + ¥16.800 + ¥3.600 = ¥30.800, ou seja, ¥800 a mais.',
        ] },
        { h: 'Não exagere nos multiplicadores', p: [
          'Se a diferença for grande, a confraternização vira um evento só para quem pode pagar. Começar com ×1,2–1,5 para os chefes facilita o ajuste. É uma referência aproximada, não uma regra.',
        ] },
        { h: 'Avise com antecedência', p: [
          'Explique de antemão o motivo dos valores tanto aos chefes quanto aos juniores. Saber só na hora da conta dificulta pagar de bom grado.',
        ] },
        { h: 'Nossas contas: chefe a 1,5× faz os outros economizarem só ¥200', p: [
          'Num jantar de ¥40.000 para 10 com 1 chefe, a base é ¥4.000 por pessoa. A 1,5× o chefe paga ¥5.800 e os outros ¥3.800; a 2×, ¥7.300 e ¥3.700; a 3×, ¥10.000 e ¥3.400.',
          'O chefe paga ¥1.800 a mais, mas cada um dos outros economiza só ¥200. Com 5 pessoas a economia é de ¥300; com 20, de ¥100. Num grupo grande, o extra do chefe é mais um gesto do que um desconto, e isso muda o jeito de pedir.'
        ] },
        { h: 'Agradeça pelo que ficou possível, não pelo valor', p: [
          'Só «obrigado por pagar mais» soa um pouco formal. Algo como «graças a você os novatos pagaram só ¥3.800 e o pessoal do segundo ano pôde vir tranquilo» funciona bem melhor.',
          'Também vale fazer em 2 momentos: umas palavras do organizador no fim do jantar e uma mensagem no dia seguinte.'
        ] },
      ],
      tips: [
        { h: 'A forma mais comum de pagar confraternizações de trabalho é dividir igualmente', p: 'Numa pesquisa da Basement Ups, as formas de pagar a conta de confraternizações de empresa foram: dividida igualmente 37%, paga a empresa 27%, paga o mais velho 21% (o artigo que a apresenta não informa a data). «O chefe paga para todos» não é o padrão principal.' },
        { h: 'Um pouco mais da metade quer que o chefe pague', p: 'Numa pesquisa de 2017 do Mynavi News (303 pessoas), 57,8% disseram que gostariam que o chefe pagasse e 42,2% disseram que não. Mais de 4 em cada 10 não esperam isso. Mesmo que um chefe pague mais, manter o valor num nível em que seja fácil agradecer causa menos desconforto.' },
      ],
      faq: [
        { q: 'Quanto a mais um chefe costuma pagar?', a: 'Não há número padrão. Existem exemplos como ×1,2–1,5, mas siga os costumes da sua empresa.' },
        { q: 'O Kanji Warikan aceita multiplicadores?', a: 'O Kanji Warikan permite definir o desconto do organizador e o excedente. Também mostra quantas vezes o valor base os demais pagam.' },
        { q: 'Como peço ao chefe para pagar mais?', a: 'O comum é o organizador conversar antes: «Tudo bem você contribuir um pouco mais desta vez?». Sugerir uma proporção ou um valor facilita a decisão.' },
      ],
      sources: ['Financial Field: «Meu subordinado virou meu chefe…» (pesquisa da Basement Ups; em japonês)', 'Mynavi News: «Você quer que seu chefe pague?» (2017; em japonês)'],
    },
    {
      slug: 'sekai-warikan',
      title: 'Como se divide a conta pelo mundo: Coreia, China, Alemanha e EUA',
      description: 'Na Coreia paga o mais velho, na China o anfitrião, na Alemanha a gorjeta é opcional e é comum arredondar, e nos EUA a gorjeta é somada. Diferenças culturais ao pagar a conta, com fontes.',
      lead: 'Mesmo que dividir a conta seja normal no Japão, as ideias sobre «quem paga» mudam muito pelo mundo. É útil antes de uma viagem de trabalho, de estudar no exterior ou de comer com amigos estrangeiros.',
      sections: [
        { h: 'Coreia: costumam pagar os mais velhos e os anfitriões, mas isso está mudando', p: [
          'Uma confraternização de empresa na Coreia se chama «hoesik». Segundo o Korea JoongAng Daily, ainda é comum que pague por todos a pessoa de maior posição ou o anfitrião do encontro (principalmente nos negócios).',
          'Enquanto isso, os mais jovens dividem cada vez mais a conta. O Korea Times informa que a geração Z tende a pagar só o que cada um pediu, o que pode parecer frio às gerações mais velhas, acostumadas a se revezar para pagar.',
        ] },
        { h: 'China: paga o anfitrião; dividir é para relações próximas', p: [
          'Na China, quem convidou (o anfitrião) paga logo, sem se preocupar com o valor, o que demonstra sinceridade. Algumas explicações dizem que dividir (AA) pode ser visto como calculismo, a menos que sejam amigos muito próximos.',
          'Entre amigos, também é comum se revezar para pagar. Em cidades como Pequim e Xangai, os jovens dividem as contas, ajudados pelas funções de dividir dos aplicativos de pagamento. Mas as diferenças entre cidades e gerações são grandes, então é mais seguro não generalizar.',
        ] },
        { h: 'Alemanha: a gorjeta é opcional; é comum arredondar', p: [
          'As informações turísticas oficiais de Berlim dizem que a gorjeta é voluntária: um costume, não uma obrigação. Os restaurantes normalmente não acrescentam taxa de serviço à conta, então em restaurantes e cafés informais o hábito local é arredondar para o valor seguinte.',
        ] },
        { h: 'EUA: a gorjeta é somada à refeição', p: [
          'Nos restaurantes dos EUA, a gorjeta é somada ao custo da refeição. Muitos lugares deixam você escolher o percentual da gorjeta na tela de pagamento. A «gratuity» ou o «service charge» podem já estar incluídos na conta, então confira.',
          'Ao dividir, decidam antes se a gorjeta será dividida igualmente ou proporcionalmente ao que cada um comeu.',
        ] },
        { h: 'Nossas contas: um jantar de ¥48.000 para 8, pago do jeito de 4 países', p: [
          'Dividido igualmente, como no Japão, dá ¥6.000 por pessoa. Somando 18% de gorjeta, como num restaurante dos Estados Unidos, o total fica ¥56.640, ou ¥7.080 cada; com 20%, ¥7.200 cada.',
          'Se 2 pessoas mais velhas pagam 1,5 parte, como é comum na Coreia, elas pagam ¥8.000 e as outras 6, ¥5.400. Se cada um paga o que pediu, como é costume na Alemanha, depende do pedido. O mesmo jantar pode variar mais de ¥1.000 por pessoa conforme o jeito de pagar.'
        ] },
        { h: 'Com amigos estrangeiros, combine na primeira frase', p: [
          'Com gente de outra cultura de pagamento, combinar ao sentar deixa tudo mais simples. «Shall we split it evenly?» ou «Separate checks?» são jeitos fáceis de perguntar.',
          'Em países com gorjeta, dizer logo «vamos dividir já com a gorjeta» evita refazer a conta no final.'
        ] },
      ],
      tips: [
        { h: 'Na China, os aplicativos ajudam a dividir', p: 'Os aplicativos de pagamento chineses têm funções de dividir. Segundo as explicações, o Alipay tem uma função «AA» e o WeChat tem uma função de dividir dentro dos chats em grupo. Os aplicativos reduzem a barreira psicológica de dividir.' },
        { h: 'Mesmo num só país, as gerações são diferentes', p: 'Na Coreia os jovens dividem mais, e nas cidades chinesas também. Não presuma que «neste país se faz assim»; perguntar «conta separada ou junta?» é o mais seguro.' },
      ],
      faq: [
        { q: 'É falta de educação dividir a conta no exterior?', a: 'Depende do país e da ocasião. Na China, pode-se evitar dividir com alguém com quem não há intimidade. Se tiver dúvida, pergunte antes qual é o costume.' },
        { q: 'Como tratar a gorjeta ao dividir?', a: 'Pode dividir igualmente ou conforme o que cada um comeu. Decidir antes facilita o pagamento.' },
        { q: 'Como se divide a conta na Coreia?', a: 'O costume de a pessoa mais velha ou quem convidou pagar ainda é forte, mas dizem que dividir está crescendo entre os mais jovens. Depende da relação, então perguntar é o mais seguro.' },
      ],
      sources: ['Korea JoongAng Daily: «Eu pago. É por minha conta!»', 'Korea Times: a geração Z divide o custo exato', 'eChineseLearning: quando dividir a conta (AA)', 'Berlin.de: gorjeta', 'JAL Card: gorjeta nos EUA (em japonês)'],
    },
    {
      slug: 'going-dutch',
      title: 'Por que dividir a conta é «going Dutch»? O mito e o que se sabe',
      description: 'A origem de «going Dutch». Há provas da popular história do insulto das guerras anglo-holandesas? O que dizem dicionários e fontes de etimologia, em linguagem simples.',
      lead: 'A expressão inglesa para dividir a conta é «going Dutch». Por que os holandeses?',
      sections: [
        { h: 'Significado: cada um paga a sua parte', p: [
          '«Dutch treat» e «going Dutch» significam que cada pessoa paga o que lhe cabe, em vez de uma só pagar por todos. Corresponde ao japonês «warikan».',
        ] },
        { h: 'A história popular: as guerras anglo-holandesas', p: [
          'Uma história muito difundida conta que, durante as guerras do século XVII entre a Inglaterra e os Países Baixos, os ingleses zombavam dos holandeses como sovinas e assim nasceu a expressão. A Atlas Obscura, uma revista na web, também apresenta a possibilidade de essa rivalidade ser a origem.',
        ] },
        { h: 'A visão dos dicionários: não se encontraram provas', p: [
          'O Dictionary.com diz que não encontrou nenhuma prova que sustente essa história. «Dutch treat» é registrado pela primeira vez em um jornal do Missouri em 1873, e a visão mais forte é a de que seja uma expressão americana do século XIX. A forma verbal «go Dutch» é registrada em 1914.',
          'O Dictionary.com explica que «Dutch» aqui talvez não se refira ao povo dos Países Baixos, e sim aos «Pennsylvania Dutch» (imigrantes de ascendência alemã e suíça). Outra fonte explica que «Dutch» era usado no sentido de alemão. Ou seja, há até opiniões diferentes sobre a que «Dutch» se refere.',
        ] },
        { h: 'Uma observação sobre o uso', p: [
          'Numa conversa com estrangeiros, dizer «Let’s split the bill.» permite não se preocupar com a origem da expressão.',
        ] },
        { h: 'Mensagens de exemplo para cobrar em inglês', p: [
          '«It comes to 3,800 yen each. Please pay me by Friday. Cash or PayPay is fine.» (Dá esse valor por pessoa; me pague até sexta, em dinheiro ou PayPay.)',
          'Se os organizadores têm desconto, acrescente o motivo para ninguém entender errado: «The organizers pay a little less, so it is 4,300 yen for everyone else.»'
        ] },
        { h: 'Como se diz divisão escalonada em inglês?', p: [
          'Não existe uma palavra única para uma divisão em que cada um paga um valor diferente. «Split it unevenly» ou «split it by ratio» passam a ideia.',
          'Dizer quantas partes alguém paga, como em «The boss pays 1.5 shares.», é concreto e fácil de entender.'
        ] },
      ],
      tips: [
        { h: 'Há outras expressões em inglês para a mesma coisa', p: '«Split the bill» e «Let’s split it» significam simplesmente dividir a conta e qualquer pessoa entende. Não usam «Dutch», então você não precisa se preocupar com a etimologia.' },
        { h: 'Cuidado com etimologias curiosas', p: 'Histórias divertidas sobre a origem das palavras se espalham fácil e, muitas vezes, viram crença comum sem provas. Como aqui, os redatores de dicionários às vezes escrevem «sem provas». É mais exato dizer «diz-se que há uma teoria de que…».' },
      ],
      faq: [
        { q: '«Going Dutch» é um insulto?', a: 'Uma das teorias sobre a origem é que zombava dos holandeses, então algumas pessoas se importam. A origem real não é conhecida, e por isso «split the bill» é uma alternativa segura.' },
        { q: 'Desde quando é usada?', a: 'Diz-se que o exemplo mais antigo de «Dutch treat» é de um jornal americano de 1873, e «go Dutch» tem registro de 1914.' },
        { q: 'Qual é a expressão mais comum em inglês para dividir a conta?', a: '«Split the bill» é a mais usada. «Go Dutch» também é entendida, mas algumas pessoas acham meio antiquada.' },
      ],
      sources: ['Dictionary.com: going Dutch', 'Atlas Obscura: The Warlike Origins of «Going Dutch»', 'World Wide Words: Going Dutch'],
    },
    {
      slug: 'warikan-rekishi',
      title: 'História e origem de «warikan»: de «kakushutsu» a «warikan»',
      description: 'Quão antiga é a palavra «warikan»? Seguimos os anos de primeira aparição nos dicionários: «kakushutsu» no fim do período Muromachi, «warimae» no período Edo e «warikan» no início da era Showa.',
      lead: 'A palavra «warikan», que você usa sem pensar, é a forma mais recente de palavras que remontam ao período Muromachi (antes de 1573).',
      sections: [
        { h: 'Fim do período Muromachi: «kakushutsu»', p: [
          'No fim do período Muromachi (século XVI), chamava-se «kakushutsu» o fato de cada pessoa contribuir com um pouco de dinheiro ou bens. Não significava dividir igualmente: cada um dava o que podia.',
        ] },
        { h: '1737: «warimae»', p: [
          'Segundo o Nihon Kokugo Daijiten, o exemplo mais antigo de «warimae», que significa uma parte igual, é de 1737, em meados do período Edo. «Warimae» é a parte atribuída a cada pessoa quando se recolhe ou se divide dinheiro.',
        ] },
        { h: '1867: «warimae kanjo»; 1925: «warikan»', p: [
          'Diz-se que o exemplo mais antigo de «warimae kanjo» é de 1867 (os últimos anos do período Edo). Diz-se que a forma abreviada «warikan» é de 1925 (o fim da era Taisho). Diz-se que a grafia «割り勘» se difundiu no início da era Showa.',
        ] },
        { h: 'O «warikan» atual remonta a cerca de 100 anos', p: [
          'A palavra «warikan» pode ser rastreada até registros de cerca de 100 anos atrás. No entanto, o ano de primeira aparição no dicionário é «o exemplo mais antigo confirmado», não necessariamente o ano em que a palavra começou a ser usada. Pode ter sido usada antes.',
        ] },
        { h: 'Contando os anos: quanto a palavra levou para encurtar', p: [
          'Colocando lado a lado os primeiros registros dos dicionários, foram 130 anos de «warimae» (1737) a «warimae kanjo» (1867) e 58 daí até «warikan» (1925). Em 2026, «warikan» completa 101 anos registrados.',
          'Dá para ver uma palavra longa encurtando com o uso. Hoje ela também aparece muito escrita em katakana.'
        ] },
        { h: 'Outras palavras para warikan e quando usar', p: [
          'Para dividir igual, «kinto-wari» ou «atama-wari»; para pagar só o que consumiu, «jippi seisan» ou «kakuji barai»; para valores diferentes conforme o papel, «keisha warikan». Usar a palavra certa evita mal-entendidos.',
          'Num aviso de cobrança, só «warikan» costuma ser lido como «igual para todos». Se os valores mudam, diga «divisão escalonada» logo no início.'
        ] },
      ],
      tips: [
        { h: 'Não foi possível confirmar a teoria de que vem de «dividir a conta»', p: 'Muitas vezes se vê a explicação de que «warikan vem de “dividir a conta”», mas, no que verificamos, não encontramos nenhuma afirmação que a sustente diretamente. Os dicionários dizem que é uma abreviação de «warimae kanjo».' },
        { h: 'Desde o período Edo houve várias palavras para a mesma ideia', p: 'O mesmo sentido foi expresso como «kakushutsu», «warimae» e «warimae kanjo», mudando um pouco com a época. A divisão escalonada de hoje pode ser vista como uma forma nova que acrescenta diferenças de cargo à ideia da divisão igual.' },
      ],
      faq: [
        { q: 'Dividir a conta é um costume exclusivamente japonês?', a: 'Não. O inglês tem «going Dutch» e «split the bill». Mas quem paga muda conforme o país.' },
        { q: 'O que significa «kan» em «warikan»?', a: 'Os dicionários dizem que é a forma curta de «warimae kanjo», e considera-se que o «kan» é o de «kanjo» (conta).' },
        { q: 'Que outras palavras significam warikan?', a: '«Kinto-wari», «atama-wari», «kakuji barai», «jippi seisan» e «keisha warikan» são comuns. Escolher a palavra do método evita confusão na hora de cobrar.' },
      ],
      sources: ['MoneyForward: origem de «warikan» (apresenta os anos de primeira aparição do Nihon Kokugo Daijiten; em japonês)'],
    },
    {
      slug: 'nomanai-hito',
      title: 'Como quem não bebe deve pagar: o mesmo valor, menos ou conta separada',
      description: 'Três formas de quem não bebe pagar numa confraternização com bebida, com o lado bom e o ruim de cada uma. Numa pesquisa, mais de 30% estavam insatisfeitos com o pagamento em confraternizações de empresa.',
      lead: 'É justo que quem bebe e quem não bebe paguem o mesmo? É um assunto com o qual os organizadores costumam se atrapalhar.',
      sections: [
        { h: 'Três formas', p: [
          '(1) Todos pagam o mesmo. É o mais simples, mas quem não bebe costuma ficar descontente. (2) Quem não bebe paga um pouco menos. É comum um desconto de ¥500–1.000. (3) Bebidas em conta separada. É justo porque cada um paga o que bebeu, mas dá mais trabalho.',
        ] },
        { h: 'Exemplo para (2)', p: [
          'Exemplo: um menu com bebida à vontade de ¥5.000 para 12 pessoas (9 bebem, 3 não). Dão-se ¥1.000 de desconto às 3 pessoas que não bebem. Elas pagam ¥3.000 a menos no total, e as 9 que bebem dividem essa diferença. ¥3.000 ÷ 9 ≈ ¥333, então quem bebe paga ¥5.333, arredondado para cima a ¥5.400. Quem não bebe paga ¥4.000.',
          'O total é ¥5.400 × 9 + ¥4.000 × 3 = ¥60.600, ou seja, ¥600 a mais que o custo de ¥60.000.',
        ] },
        { h: 'Decidir antes e escrever no convite', p: [
          'Se alguém diz depois da confraternização «quem bebe devia pagar mais», surge discussão. Se o convite tiver uma linha — «quem não bebe tem ¥1.000 de desconto» —, os participantes podem escolher por conta própria.',
        ] },
        { h: 'Não incentive a beber', p: [
          'Há muitos motivos para não beber: constituição, dirigir, saúde. Mesmo sem perguntar o motivo, oferecer uma opção «mais barata» permite que quem não bebe participe à vontade.',
        ] },
        { h: 'Nossas contas: quem não bebe com 30% de desconto ou pagando metade', p: [
          'Num jantar de ¥50.000 para 10, arredondando em ¥100: com 1 pessoa que não bebe a 30% de desconto, quem bebe paga ¥5.200 e ela ¥3.600. Com 2, ¥5.400 e ¥3.700; com 3, ¥5.600 e ¥3.900.',
          'Pagando metade, com 2 que não bebem fica ¥5.600 para quem bebe e ¥2.800 para elas; com 3, ¥5.900 e ¥2.900. Se forem 3 ou mais que não bebem, 30% de desconto em vez de metade deixa o extra de quem bebe em uns ¥600 por pessoa.'
        ] },
        { h: 'Uma linha para pôr no aviso', p: [
          '«Quem não bebe paga ¥3.600 (tiramos a parte da bebida liberada).» Colocar o valor e o motivo juntos evita que alguém precise tocar no assunto.',
          'Cada um tem seus motivos para não beber. Escrever só «quem não bebe» deixa a pessoa escolher sem explicar nada.'
        ] },
      ],
      tips: [
        { h: 'Mais de 30% estavam insatisfeitos com o pagamento nas confraternizações com bebida', p: 'Numa pesquisa da pring de 2018, mais de 30% das pessoas estavam insatisfeitas com o pagamento nas confraternizações de empresa, e foram relatados problemas como gente que foi embora sem pagar.' },
        { h: 'Ainda se ouve insatisfação com «o mesmo valor para quem não bebe»', p: 'Um artigo do Mynavi News de 2026 também apresentou a insatisfação com o fato de quem não bebe pagar o mesmo que quem bebe, e vozes que não conseguem aceitar isso como «uma extensão do trabalho» (não foi possível confirmar nenhuma porcentagem no artigo). Sobre os banquetes chineses também se aponta que dividir igualmente é injusto por causa do grande consumo de álcool e cigarro. É uma preocupação que atravessa fronteiras.' },
      ],
      faq: [
        { q: 'Como tratar quem só toma bebidas sem álcool?', a: 'Num menu com bebida à vontade, há exemplos de deixar um pouco mais barato quem só toma bebidas sem álcool. O organizador decide a diferença e escreve no convite.' },
        { q: 'E se o organizador for quem mais bebe?', a: 'Pense no desconto do organizador separadamente das diferenças no quanto cada um bebeu. Escrever as duas coisas no convite facilita a aceitação.' },
        { q: 'Quem não bebe paga igual num plano de bebida liberada?', a: 'Muitos restaurantes cobram o plano de todos, então costuma ficar igual. Se isso incomoda, os outros podem cobrir um pouco cada um da parte de quem não bebe.' },
      ],
      sources: ['Mynavi News (7 de novembro de 2026; em japonês)', 'pring: pesquisa sobre o pagamento em confraternizações de empresa (2018; em japonês)', 'eChineseLearning: quando dividir a conta (AA)'],
    },
    {
      slug: 'jun-arukoru',
      title: 'Conte as bebidas em «álcool puro»: 500 ml de cerveja são cerca de 20 g, e uma lata de chuhai?',
      description: 'Uma dose nem sempre é uma dose. O Ministério da Saúde, Trabalho e Bem-Estar do Japão conta o álcool em gramas de álcool puro. Veja a fórmula e exemplos com cerveja, chuhai e saquê.',
      lead: 'O governo não conta as bebidas por copos, e sim em gramas de álcool puro. Aqui está a conta pouco conhecida.',
      sections: [
        { h: 'O que é «álcool puro»?', p: [
          'O guia do Ministério da Saúde, Trabalho e Bem-Estar sobre beber com cuidado com a saúde diz que é importante olhar a quantidade de álcool puro de uma bebida e decidir o seu próprio limite.',
          'A fórmula é: volume (ml) × teor alcoólico (%) ÷ 100 × 0,8. O 0,8 é a densidade do álcool.',
        ] },
        { h: 'Vamos calcular', p: [
          '500 ml de cerveja a 5% são 500 × 5 ÷ 100 × 0,8 = 20 g. O guia dá o mesmo valor como exemplo.',
          'Com a mesma fórmula, uma lata de 350 ml de chuhai a 7% tem cerca de 19,6 g, uma lata de 500 ml a 7% tem 28 g e um go (180 ml) de saquê a 15% tem cerca de 21,6 g. São valores calculados pela fórmula; o teor varia conforme o produto, então confira o rótulo.',
        ] },
        { h: 'O guia do Ministério', p: [
          'O guia diz que uma ingestão média diária de 40 g ou mais de álcool puro para homens, ou de 20 g ou mais para mulheres, aumenta o risco de doenças relacionadas ao estilo de vida.',
          'Isso não é uma linha de «até aqui é seguro» e não indica a tolerância pessoal de ninguém. Os efeitos variam com a idade, o sexo e a constituição.',
        ] },
        { h: 'O que quem organiza deve ter em mente', p: [
          'O plano básico nacional do Japão pede que não se insista em beber com quem não costuma beber.',
          'O assédio com álcool pode acontecer mesmo sem intenção, e obrigar a beber já causou intoxicação alcoólica aguda e até mortes. Perguntar primeiro sobre bebidas sem álcool ajuda quem não bebe a ficar tranquilo, e isso faz parte do trabalho de quem organiza.',
        ] },
        { h: 'Tabela rápida: quantos gramas tem uma bebida?', p: [
          'Com tamanhos e teores supostos e a fórmula «ml × teor × 0,8»: um chope médio (350 ml, 5%) tem 14,0 g; um highball ou sour de limão (350 ml, 7%), 19,6 g; um go de saquê (180 ml, 15%), 21,6 g; uma taça de vinho (120 ml, 12%), 11,5 g.',
          'Tamanhos e teores mudam de bar para bar, então são valores aproximados. Mesmo assim, entre uma cerveja e um sour a diferença é de 1,4 vez.'
        ] },
        { h: 'Em qual copo se chega a 20 g?', p: [
          'Tomando 20 g como linha, são cerca de 1,4 chope médio, mais ou menos 1 highball ou sour, e o saquê passa disso num único go.',
          'Três ou quatro bebidas num plano de bebida liberada de 2 horas dão uns 40 g, seja qual for a bebida. Ajuda se o organizador deixar fácil pedir refrigerante.'
        ] },
      ],
      tips: [
        { h: '«Uma dose» pode ter 1,4 vez mais', p: 'Com os mesmos 500 ml, a cerveja a 5% tem 20 g e o chuhai a 7% tem 28 g. Como 28 ÷ 20 = 1,4, é 1,4 vez mais álcool. Numa confraternização com bebida à vontade, olhar o teor e não o número de copos ajuda a não exagerar.' },
        { h: 'O «0,8» tem a ver com o peso', p: 'O 0,8 da fórmula é a densidade do álcool (seu peso comparado ao mesmo volume de água). Os gramas medem o peso do álcool, que é uma contagem diferente dos mililitros que você bebe.' },
      ],
      faq: [
        { q: 'Como se calcula o álcool puro?', a: 'Volume (ml) × teor (%) ÷ 100 × 0,8. Por exemplo, 500 ml de cerveja a 5% são 20 g.' },
        { q: '40 g para homens e 20 g para mulheres são quantidades seguras?', a: 'Não. São as médias diárias a partir das quais se diz que o risco de doenças relacionadas ao estilo de vida aumenta. Não são uma quantidade segura nem uma tolerância pessoal.' },
        { q: 'O que fazer quando alguém na confraternização não bebe?', a: 'Não insista para que beba e garanta que haja bebidas sem álcool. Os efeitos variam conforme a constituição, então nunca force ninguém.' },
        { q: 'Quanto álcool puro tem um highball?', a: 'Com 350 ml e 7%, cerca de 19,6 g. Muda com o tamanho do copo e o teor, então use como referência.' },
      ],
      sources: ['Ministério da Saúde, Trabalho e Bem-Estar: guia para beber com cuidado com a saúde (em japonês)'],
    },
    {
      slug: 'kousei-haibun',
      title: 'Como repartir o que não se divide exatamente: o método D’Hondt das eleições aplicado a prêmios',
      description: 'Repartir prêmios ou dinheiro em proporção ao tamanho dos grupos quase nunca dá exato. Experimentamos os métodos D’Hondt e do maior resto, usados para distribuir cadeiras nas eleições.',
      lead: 'Você quer dar 10 prêmios de um bingo a três departamentos de tamanhos diferentes. O jeito de distribuir as cadeiras numa eleição pode ajudar.',
      sections: [
        { h: 'As eleições também têm o problema de «não dividir exato»', p: [
          'Na representação proporcional, as cadeiras são dadas conforme os votos, mas os números quase nunca dão exatos. Por isso se usa um método de cálculo fixo.',
          'A Câmara dos Representantes e a Câmara dos Conselheiros do Japão usam o método D’Hondt para as cadeiras proporcionais.',
        ] },
        { h: 'Como funciona o D’Hondt', p: [
          'Divida o número de cada grupo por 1, 2, 3 e assim por diante, e distribua as cadeiras aos maiores resultados (quocientes) até acabarem.',
          'Num exemplo eleitoral, distribuir 6 cadeiras entre quatro partidos com 10.000, 4.500, 3.000 e 1.000 votos resulta em 4, 1, 1 e 0 cadeiras.',
        ] },
        { h: 'Repartir 10 prêmios', p: [
          'Digamos que o departamento A tenha 12 pessoas, o B 7 e o C 3 (22 no total), e haja 10 prêmios. Com o D’Hondt, A recebe 6, B recebe 3 e C recebe 1.',
          'Com o método do maior resto, divide-se pelo número de pessoas por prêmio (22 ÷ 10 = 2,2), distribuem-se os números inteiros e o restante vai para os maiores restos. Neste exemplo também dá 6 para A, 3 para B e 1 para C.',
        ] },
        { h: 'O método pode mudar o resultado', p: [
          'O método do maior resto é conhecido por um efeito estranho: aumentar o total pode fazer a parte de um grupo diminuir (o «paradoxo do Alabama»).',
          'Decidam e anunciem o método antes de distribuir e não haverá discussão depois.',
        ] },
        { h: 'Nossas contas: 5 prêmios para equipes de 6, 3 e 1', p: [
          'Pelo método D\'Hondt, a equipe de 6 leva 4, a de 3 leva 1 e a de 1 fica com 0. Pelo método dos maiores restos fica 3, 2 e 0. Com o mesmo número de pessoas, a parte da equipe do meio muda conforme o método.',
          'O D\'Hondt favorece um pouco as equipes grandes. Combinar o método antes evita reclamações com o resultado.'
        ] },
        { h: 'Nossas contas: dividir ¥900 de sobra entre 3 departamentos', p: [
          'Para departamentos de 12, 7 e 3 pessoas, dividimos nove moedas de ¥100 pelo número de pessoas. Tanto D\'Hondt quanto maiores restos dão ¥500, ¥300 e ¥100.',
          'Dividir assim, pela proporção, convence mais os departamentos pequenos do que um vago «a sobra vai para o segundo rolê da equipe maior».'
        ] },
      ],
      tips: [
        { h: 'D’Hondt leva o nome de um estudioso belga', p: 'O método leva o nome do jurista belga Victor D’Hondt. Diz-se que ele o propôs em 1899 e que foi usado na eleição da câmara baixa da Bélgica no ano seguinte.' },
        { h: 'Também serve para o dinheiro que sobra', p: 'Quando alguns organizadores dividem a sobra do arredondamento para cima a ¥100, a mesma ideia serve. Trate a parte de carga de cada pessoa como «votos» e terá um jeito fundamentado de dividir.' },
      ],
      faq: [
        { q: 'O que é o método D’Hondt?', a: 'Divide-se o número de cada grupo por 1, 2, 3… e distribui-se aos maiores resultados. É usado nas eleições de representação proporcional do Japão.' },
        { q: 'Em que difere do método do maior resto?', a: 'O do maior resto divide por uma cota padrão, distribui os números inteiros e dá o que sobra aos maiores restos. Os resultados podem ou não coincidir.' },
        { q: 'O que fazer quando a conta não dá exata?', a: 'O normal é arredondar em ¥100 ou parecido e combinar para que serve a sobra. Se a sobra for dividida entre vários grupos, dá para usar D\'Hondt e métodos parecidos.' },
      ],
      sources: ['Comissão Eleitoral da Província de Shimane: distribuição de cadeiras pelo método D’Hondt (em japonês)', 'Seijiyama: o método D’Hondt para as cadeiras proporcionais (em japonês)', 'All About: como as cadeiras proporcionais são distribuídas (em japonês)'],
    },
    {
      slug: 'kaihi-takasugi',
      title: 'Como saber se o valor está alto demais: múltiplos do preço base, números de pesquisas e o que escrever no convite',
      description: 'Um jeito de checar se o valor está alto demais perguntando «quantas vezes o preço base é?», com exemplos. Também uma pesquisa sobre confraternizações de empresa e o que pôr no convite.',
      lead: 'Quando o organizador acrescenta um excedente ou um desconto, o que os demais pagam sobe um pouco. Eis um jeito de conferir com números se passou do ponto.',
      sections: [
        { h: 'Julgue o «alto demais» pela relação com o preço base', p: [
          'Aqui, chama-se «preço base» o custo total dividido pelo número total de pessoas. Olhar quantas vezes o preço base cada convidado paga mostra de relance o tamanho do acréscimo.',
          'O Kanji Warikan mostra um aviso quando esse múltiplo chega a 1,2 ou mais. É uma referência que definimos nós mesmos, não um padrão legal nem de pesquisa.',
        ] },
        { h: 'Exemplo: ¥30.000, 10 pessoas, mudando o excedente', p: [
          'Para ¥30.000 e 10 pessoas (1 organizador), o preço base é ¥30.000 ÷ 10 = ¥3.000. Se o organizador não paga e o excedente é ¥0, ¥3.000 ou ¥6.000, cada convidado paga ¥3.400, ¥3.700 ou ¥4.000 (arredondado para cima a ¥100).',
          'Os múltiplos são 3.400 ÷ 3.000 ≈ 1,13, 3.700 ÷ 3.000 ≈ 1,23 e 4.000 ÷ 3.000 ≈ 1,33. Mesmo com excedente zero, o organizador não pagar eleva o valor dos demais a cerca de 1,13 vez.',
        ] },
        { h: 'Números de pesquisas também ajudam', p: [
          'Numa pesquisa da pring de 2018, o valor «desejável» médio para uma confraternização de empresa foi de ¥2.636 para funcionários comuns e de ¥16.186 para chefes de departamento ou acima. A pesquisa também apontou uma grande diferença em relação ao que as pessoas realmente pagavam.',
          'Também foi informado que mais de 30% estavam insatisfeitos com o pagamento nas confraternizações de empresa. No entanto, a pesquisa tem cerca de oito anos e varia conforme o tipo de evento. Não é o valor atual, então encare-a como mais uma referência.',
        ] },
        { h: 'Escreva o detalhamento no convite', p: [
          'Ouvir só o valor dá a impressão de caro. Acrescentar uma linha sobre o desconto do organizador ou sobre para que servirá o excedente faz as pessoas aceitarem melhor.',
          'A «mensagem para os participantes» do Kanji Warikan (versão japonesa) escreve automaticamente o desconto do organizador, a unidade de arredondamento e quanto a mais que o custo é arrecadado.',
        ] },
        { h: 'Nossas contas: o maior lucro sem passar de 1,2×', p: [
          'Com 1 organizador e sem desconto, procuramos o maior lucro que mantém os outros em até 1,2 vez o valor base: ¥6.000 para ¥30.000 e 10 pessoas, ¥4.000 para ¥20.000 e 5, ¥10.000 para ¥50.000 e 10, e ¥20.000 para ¥100.000 e 20.',
          'Em todos os casos deu exatamente 20% do custo. «Lucro do organizador até 20% do custo» é uma regra prática útil para definir o valor.'
        ] },
        { h: 'Como escrever para ninguém dizer «você cobrou demais»', p: [
          'Acrescente a conta entre parênteses: «Valor ¥3.300 (restaurante ¥30.000 + ¥3.000 pelo trabalho do organizador, dividido por 10)».',
          'Dizer isso logo de cara é muito mais confortável para todos do que descobrir a sobra depois.'
        ] },
      ],
      tips: [
        { h: 'O mesmo excedente pesa mais com menos gente', p: 'Dividir um excedente de ¥3.000 entre 9 convidados dá cerca de ¥333 cada, mas entre 4 dá ¥750. Em festas pequenas o mesmo excedente gera um múltiplo maior, então olhe primeiro o múltiplo.' },
        { h: 'O múltiplo é um sinal de «atenção», não uma proibição', p: 'Passar de 1,2 vez não significa que não se pode fazer. Se você explicou o motivo antes e todos concordam, tudo bem. O que importa é explicar antes de cobrar.' },
      ],
      faq: [
        { q: 'Até que múltiplo é aceitável?', a: 'Não há padrão fixo. O Kanji Warikan mostra um aviso a partir de 1,2, mas é só uma referência. O que importa é explicar o motivo antes.' },
        { q: 'O que é o preço base?', a: 'O custo total dividido pelo número total de pessoas. O Kanji Warikan o arredonda para cima a uma unidade como ¥100 e o usa para calcular o múltiplo.' },
        { q: 'Quanto de excedente é normal?', a: 'Não há valor definido. Calcule primeiro com excedente ¥0 e depois veja quantas vezes o preço base é o acréscimo.' },
        { q: 'Quanto o organizador pode cobrar pelo trabalho?', a: 'Não há regra. Nas contas deste site, para os outros não passarem de 1,2 vez o valor base, o lucro tem como teto 20% do custo.' },
      ],
      sources: ['Relatório da pesquisa sobre confraternizações de empresa (pring, 2018, via @Press; em japonês)'],
    },
  ],
};
