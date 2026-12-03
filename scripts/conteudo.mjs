// Conteúdo do site da Vértex Investigações.
// Para editar textos, serviços, perguntas ou artigos, altere este arquivo.
// O build (npm run build) gera todas as páginas e o sitemap.xml a partir daqui.

export const site = {
  nome: "Vértex Investigações",
  url: "https://vertexinvestigacoes.com.br",
  cidade: "Porto Velho",
  uf: "RO",
  estado: "Rondônia",
  whatsapp: "5569999938050",
  whatsappLabel: "(69) 99993-8050",
  telefoneSchema: "+55-69-99993-8050",
  email: "contato@vertexinvestigacoes.com.br",
  instagram: "https://www.instagram.com/vertex.investigacoes/",
  linkedin: "https://www.linkedin.com/company/vertex-investigacoes",
  web3formsKey: "27a5ba1b-2563-4503-943d-251746de7f3b",
  // Data da última revisão das páginas gerais (início, FAQ, contato). Atualize ao editar.
  atualizado: "2026-12-03",
};

// ---------------------------------------------------------------------------
// SERVIÇOS — cada item vira uma página em /servicos/<slug>/
// ---------------------------------------------------------------------------
export const servicos = [
  {
    slug: "investigacao-conjugal",
    nome: "Investigação Conjugal e Infidelidade",
    curto: "Investigação Conjugal",
    title: "Investigação Conjugal em Porto Velho | Suspeita de Traição",
    description: "Investigação conjugal em Porto Velho/RO para casos de suspeita de infidelidade. Acompanhamento discreto, registros em foto e vídeo e relatório conclusivo.",
    resumo: "Acompanhamento discreto da rotina com registros fotográficos e em vídeo, para você decidir com base em fatos.",
    atualizado: "2026-12-03",
    h1: "Investigação Conjugal em Porto Velho",
    intro: "Desconfiar do parceiro ou da parceira é desgastante. A investigação conjugal existe para trocar a dúvida por fatos verificados, com discrição total e dentro da lei, para que você possa decidir o próximo passo com segurança.",
    secoes: [
      {
        h2: "Quando a investigação conjugal faz sentido",
        p: [
          "Mudanças bruscas de rotina, horários que não se explicam, celular sempre bloqueado, viagens ou plantões fora do comum e gastos sem justificativa são os motivos mais comuns que levam alguém a procurar um detetive particular em Porto Velho.",
          "Nenhum desses sinais prova nada sozinho. O trabalho do detetive é justamente verificar, com método, se a suspeita se confirma ou não. Muitas vezes o resultado traz alívio: a suspeita não se confirma, e a dúvida acaba.",
        ],
      },
      {
        h2: "Como funciona a investigação de infidelidade",
        h3: [
          ["Conversa inicial sigilosa", "Você conta o que está acontecendo pelo WhatsApp ou em reunião reservada. Entendemos a rotina da pessoa investigada, os horários que geram dúvida e o que você precisa descobrir."],
          ["Planejamento", "Definimos os dias e horários de maior chance de resultado, evitando custo com acompanhamento desnecessário. Você recebe um orçamento claro antes de qualquer diligência."],
          ["Acompanhamento em campo", "A equipe acompanha os deslocamentos de forma discreta, em locais públicos, com registros fotográficos e em vídeo de data, hora e local."],
          ["Relatório conclusivo", "Ao final, você recebe um relatório organizado em ordem cronológica, com as imagens e a descrição dos fatos observados."],
        ],
      },
      {
        h2: "O que é feito dentro da lei",
        p: [
          "A atividade de detetive particular é regulamentada pela Lei Federal nº 13.432/2017. Isso significa que o trabalho se baseia em observação em locais públicos, pesquisa em fontes abertas e análise de informações lícitas.",
          "Não acessamos celular, WhatsApp, e-mail ou redes sociais de terceiros, não instalamos programas espiões e não fazemos interceptação telefônica. Além de ilegais, essas práticas podem anular a prova e trazer problemas para quem contrata.",
        ],
      },
      {
        h2: "Sigilo do início ao fim",
        p: [
          "O seu nome, o caso e o resultado ficam restritos a você. O contato inicial pode ser feito apenas com o primeiro nome ou um apelido, e o relatório é entregue somente a quem contratou o serviço.",
        ],
      },
    ],
    relacionados: ["investigacao-familiar", "localizacao-de-pessoas", "buscas-cadastrais"],
    artigos: ["sinais-de-infidelidade-quando-procurar-detetive", "como-contratar-detetive-particular-porto-velho"],
  },
  {
    slug: "localizacao-de-pessoas",
    nome: "Localização de Pessoas e Devedores",
    curto: "Localização de Pessoas",
    title: "Localizar Pessoas e Devedores em Porto Velho | Detetive",
    description: "Localização de pessoas em Porto Velho e Rondônia: devedores, pessoas desaparecidas, familiares sem contato, ex-sócios e testemunhas. Atendimento sigiloso.",
    resumo: "Encontramos devedores, pessoas desaparecidas, familiares sem contato, ex-sócios e testemunhas.",
    atualizado: "2026-12-03",
    h1: "Localização de Pessoas e Devedores em Porto Velho",
    intro: "Encontrar alguém que mudou de endereço, trocou de telefone ou simplesmente sumiu exige método. Fazemos a localização de pessoas em Porto Velho, no interior de Rondônia e em outros estados, combinando pesquisa de dados e checagem em campo.",
    secoes: [
      {
        h2: "Quem podemos localizar",
        lista: [
          "Devedores que mudaram de endereço para não serem encontrados",
          "Familiares com quem se perdeu o contato",
          "Pessoas desaparecidas, em apoio à família e ao registro policial",
          "Ex-sócios, ex-funcionários e partes de um processo",
          "Testemunhas necessárias para uma ação judicial",
        ],
      },
      {
        h2: "Como é feita a localização",
        h3: [
          ["Levantamento de informações", "Partimos do que você já sabe: nome completo, CPF, data de nascimento, último endereço, cidade de origem, profissão ou nomes de parentes. Quanto mais detalhes, mais rápido o resultado."],
          ["Cruzamento de dados", "Cruzamos fontes abertas e bases de informação de acesso lícito para identificar endereços, telefones e vínculos atualizados."],
          ["Confirmação em campo", "Quando necessário, confirmamos no local se a pessoa realmente reside ou trabalha no endereço encontrado, sem que ela perceba."],
        ],
      },
      {
        h2: "Localização de devedores",
        p: [
          "Para credores, empresas e advogados, saber onde o devedor está é o primeiro passo da cobrança ou da execução. O relatório pode incluir endereço atualizado, local de trabalho e outras informações úteis para a citação ou para a negociação.",
          "Quando a dívida envolve bens que podem ter sido escondidos, o trabalho pode ser complementado com a investigação patrimonial.",
        ],
      },
      {
        h2: "Pessoas desaparecidas",
        p: [
          "Em caso de desaparecimento, o primeiro passo é sempre registrar o boletim de ocorrência. Não é preciso esperar 24 horas para isso. A investigação particular pode atuar em paralelo, apoiando a família com buscas e informações, sem substituir o trabalho da polícia.",
        ],
      },
    ],
    relacionados: ["buscas-cadastrais", "investigacao-patrimonial", "investigacao-familiar"],
    artigos: ["como-localizar-uma-pessoa-pelo-nome", "como-contratar-detetive-particular-porto-velho"],
  },
  {
    slug: "buscas-cadastrais",
    nome: "Buscas Cadastrais: Endereço, Telefone e Vínculos",
    curto: "Buscas Cadastrais",
    title: "Busca de Endereço e Telefone em Porto Velho | Vértex",
    description: "Busca cadastral em Porto Velho/RO: endereço atualizado, telefones, histórico e vínculos de pessoas e empresas, com fontes lícitas e relatório organizado.",
    resumo: "Endereço atualizado, telefones, histórico cadastral e vínculos de uma pessoa ou empresa.",
    atualizado: "2026-12-03",
    h1: "Buscas Cadastrais em Porto Velho: Endereço, Telefone e Vínculos",
    intro: "Às vezes você não precisa de um acompanhamento em campo, e sim de informação confiável: o endereço atual de alguém, um telefone de contato, ou quem está por trás de uma empresa. A busca cadastral reúne esses dados em um relatório objetivo.",
    secoes: [
      {
        h2: "O que a busca cadastral pode levantar",
        lista: [
          "Endereços atuais e anteriores",
          "Telefones vinculados à pessoa ou empresa",
          "Histórico de empresas e participações societárias",
          "Vínculos com outras pessoas e empresas",
          "Informações públicas relevantes para um negócio ou processo",
        ],
      },
      {
        h2: "Para que serve",
        h3: [
          ["Antes de fechar um negócio", "Conferir quem é a pessoa ou a empresa com quem você vai assinar um contrato, alugar um imóvel ou fazer uma venda a prazo."],
          ["Para cobrar uma dívida", "Encontrar o endereço e o contato atualizado do devedor, para negociação ou para o processo."],
          ["Para um processo judicial", "Fornecer ao advogado os dados necessários para citação ou para instruir a ação."],
        ],
      },
      {
        h2: "Fontes lícitas e respeito à LGPD",
        p: [
          "As buscas usam fontes abertas e bases de dados de acesso legal. Não fornecemos dados obtidos de forma ilegal, nem informações protegidas por sigilo bancário, fiscal ou telefônico, que dependem de autorização judicial.",
          "Os dados são tratados de acordo com a Lei Geral de Proteção de Dados e usados apenas para a finalidade informada por quem contratou.",
        ],
      },
    ],
    relacionados: ["localizacao-de-pessoas", "investigacao-patrimonial", "investigacao-empresarial"],
    artigos: ["como-localizar-uma-pessoa-pelo-nome"],
  },
  {
    slug: "investigacao-familiar",
    nome: "Investigação Familiar",
    curto: "Investigação Familiar",
    title: "Investigação Familiar em Porto Velho | Detetive Particular",
    description: "Investigação familiar em Porto Velho/RO: comportamento de filhos, cuidados com idosos, guarda e convivência, com discrição e relatório para sua decisão.",
    resumo: "Apuração discreta de situações que envolvem filhos, idosos, guarda e convivência familiar.",
    atualizado: "2026-12-03",
    h1: "Investigação Familiar em Porto Velho",
    intro: "Algumas preocupações não envolvem o casal, e sim a família: um filho adolescente com companhias novas, um idoso que pode estar sendo enganado, ou dúvidas sobre como uma criança está sendo cuidada. A investigação familiar ajuda a enxergar a situação com clareza.",
    secoes: [
      {
        h2: "Situações mais comuns",
        lista: [
          "Mudança de comportamento de filhos, companhias e locais frequentados",
          "Suspeita de que um idoso esteja sendo explorado financeiramente",
          "Verificação de cuidados com crianças em casos de guarda e convivência",
          "Conferência de cuidadores, babás e outros profissionais que trabalham na casa",
          "Apoio a advogados em ações de família",
        ],
      },
      {
        h2: "Como trabalhamos",
        h3: [
          ["Escuta e definição do objetivo", "Entendemos o que preocupa você e definimos o que precisa ser verificado, para não expor a família além do necessário."],
          ["Apuração discreta", "Observação em locais públicos e levantamento de informações lícitas, sem contato com a pessoa acompanhada."],
          ["Relatório para decisão", "Você recebe os fatos organizados, que podem orientar uma conversa em família ou ser entregues ao seu advogado."],
        ],
      },
      {
        h2: "Limites que respeitamos",
        p: [
          "O trabalho é feito dentro da Lei nº 13.432/2017 e do Estatuto da Criança e do Adolescente. Não invadimos residências, dispositivos ou contas de terceiros. Quando há indício de crime ou risco a criança ou idoso, orientamos a procurar imediatamente a polícia ou o Conselho Tutelar.",
        ],
      },
    ],
    relacionados: ["investigacao-conjugal", "localizacao-de-pessoas", "golpes-e-fraudes"],
    artigos: ["como-contratar-detetive-particular-porto-velho"],
  },
  {
    slug: "golpes-e-fraudes",
    nome: "Investigação de Golpes e Fraudes",
    curto: "Golpes e Fraudes",
    title: "Investigação de Golpes em Porto Velho | PIX e WhatsApp",
    description: "Caiu em golpe? Investigação de golpes e fraudes em Porto Velho/RO: PIX, WhatsApp, compras e estelionato. Levantamento de dados para apoiar sua denúncia e ação.",
    resumo: "Identificação de autoria e levantamento de dados em golpes pelo WhatsApp, PIX e fraudes digitais.",
    atualizado: "2026-12-03",
    h1: "Investigação de Golpes e Fraudes em Porto Velho",
    intro: "Golpes por WhatsApp, PIX, falsas vendas e investimentos milagrosos fazem vítimas todos os dias. Além do boletim de ocorrência, uma investigação particular pode reunir informações sobre quem está por trás do golpe e ajudar na recuperação do prejuízo.",
    secoes: [
      {
        h2: "Casos que investigamos",
        lista: [
          "Golpe do PIX e transferências para contas de terceiros",
          "Golpe do falso parente ou falso perfil no WhatsApp",
          "Compras e vendas pela internet que não foram entregues",
          "Falsos investimentos e empréstimos",
          "Estelionato envolvendo conhecidos, sócios ou funcionários",
        ],
      },
      {
        h2: "O que fazer logo após o golpe",
        h3: [
          ["Avise o banco imediatamente", "Peça a contestação e o uso do Mecanismo Especial de Devolução (MED) do PIX. Quanto antes, maior a chance de bloquear o valor."],
          ["Registre o boletim de ocorrência", "O registro pode ser feito pela internet na Delegacia Virtual de Rondônia ou presencialmente."],
          ["Guarde todas as provas", "Prints de conversas, comprovantes, números de telefone, perfis e links. Não apague nada."],
          ["Procure orientação", "Com as provas reunidas, a investigação particular e o seu advogado podem avaliar os próximos passos."],
        ],
      },
      {
        h2: "Como a investigação ajuda",
        p: [
          "A partir dos dados do golpe, como chaves PIX, contas, telefones e perfis, levantamos informações lícitas que podem identificar os envolvidos e seus vínculos. O relatório pode apoiar o inquérito policial e a ação de ressarcimento conduzida pelo seu advogado.",
        ],
      },
    ],
    relacionados: ["buscas-cadastrais", "investigacao-patrimonial", "investigacao-empresarial"],
    artigos: ["caiu-em-golpe-do-pix-o-que-fazer"],
  },
  {
    slug: "investigacao-patrimonial",
    nome: "Investigação Patrimonial e Bens Ocultos",
    curto: "Investigação Patrimonial",
    title: "Investigação Patrimonial em Rondônia | Bens Ocultos",
    description: "Investigação patrimonial em Porto Velho e Rondônia: rastreamento de imóveis, veículos e bens ocultos em nome de terceiros para cobranças, execuções e partilhas.",
    resumo: "Rastreamento de imóveis, veículos e participações ocultados em nome de terceiros.",
    atualizado: "2026-12-03",
    h1: "Investigação Patrimonial em Porto Velho e Rondônia",
    intro: "Quem deve e não paga muitas vezes transfere bens para parentes, sócios ou \"laranjas\". A investigação patrimonial identifica esses bens e os vínculos que permitem ao credor e ao advogado buscar a satisfação do crédito.",
    secoes: [
      {
        h2: "Para quem é indicada",
        lista: [
          "Credores e empresas com dívidas difíceis de receber",
          "Advogados em ações de execução e cumprimento de sentença",
          "Partes em divórcios e inventários com suspeita de ocultação de bens",
          "Sócios que suspeitam de desvio de patrimônio",
        ],
      },
      {
        h2: "O que pode ser identificado",
        h3: [
          ["Imóveis e veículos", "Bens em nome do investigado ou de pessoas próximas, com indícios de transferência para escapar de dívidas."],
          ["Empresas e participações", "Participações societárias diretas ou por meio de terceiros."],
          ["Sinais de patrimônio", "Padrão de vida, propriedades rurais e atividades econômicas que indicam capacidade de pagamento."],
        ],
      },
      {
        h2: "Apoio técnico a processos judiciais",
        p: [
          "O relatório é organizado para uso pelo advogado, com fontes e cronologia dos fatos. Informações protegidas por sigilo, como dados bancários e fiscais, só podem ser obtidas por ordem judicial. Nesses casos, o relatório ajuda a fundamentar o pedido ao juiz.",
        ],
      },
    ],
    relacionados: ["localizacao-de-pessoas", "buscas-cadastrais", "investigacao-empresarial"],
    artigos: ["como-localizar-uma-pessoa-pelo-nome"],
  },
  {
    slug: "investigacao-empresarial",
    nome: "Investigação Empresarial e Due Diligence",
    curto: "Investigação Empresarial",
    title: "Investigação Empresarial em Porto Velho | Due Diligence",
    description: "Investigação empresarial em Porto Velho/RO: due diligence, fraudes internas, desvio de carga, concorrência desleal e vínculos societários ocultos.",
    resumo: "Due diligence, fraudes internas, desvios de carga e vínculos societários ocultos.",
    atualizado: "2026-12-03",
    h1: "Investigação Empresarial em Porto Velho",
    intro: "Empresas, transportadoras, produtores rurais e escritórios de advocacia de Rondônia precisam de informação confiável antes de decidir. A investigação empresarial reduz riscos em negócios e apura irregularidades com discrição.",
    secoes: [
      {
        h2: "Serviços para empresas",
        h3: [
          ["Due diligence", "Investigação prévia de sócios, empresas e parceiros antes de sociedades, aquisições, arrendamentos de terra ou contratação de pessoas-chave."],
          ["Fraudes internas", "Apuração de desvios, conflitos de interesse, empresas de fachada ligadas a funcionários e vazamento de informações."],
          ["Desvio de carga e sinistros", "Apuração técnica de desvios no transporte, adulteração de documentos e sinistros com suspeita de fraude."],
          ["Concorrência desleal", "Levantamento de vínculos e práticas que prejudicam o seu negócio, para embasar medidas jurídicas."],
        ],
      },
      {
        h2: "Discrição para não afetar a operação",
        p: [
          "A apuração é planejada para não expor a empresa nem alertar os envolvidos. O resultado é entregue em relatório técnico, que pode orientar a decisão da diretoria ou ser usado pelo departamento jurídico.",
        ],
      },
    ],
    relacionados: ["investigacao-patrimonial", "buscas-cadastrais", "golpes-e-fraudes"],
    artigos: ["como-contratar-detetive-particular-porto-velho"],
  },
];

// ---------------------------------------------------------------------------
// PERGUNTAS FREQUENTES — página /perguntas-frequentes/
// ---------------------------------------------------------------------------
export const faqs = [
  ["Contratar um detetive particular é legal?", "Sim. A profissão é regulamentada pela Lei Federal nº 13.432/2017. O detetive pode coletar dados e informações de forma lícita, como observação em locais públicos e pesquisa em fontes abertas, sempre a pedido de um cliente."],
  ["Vocês conseguem acessar o WhatsApp ou o celular do meu parceiro?", "Não. Acessar celular, WhatsApp, e-mail ou redes sociais de outra pessoa sem autorização é crime, e a prova obtida dessa forma não vale na Justiça. Desconfie de quem oferece esse tipo de serviço. A investigação conjugal é feita com acompanhamento em locais públicos e registros em foto e vídeo."],
  ["Quanto custa uma investigação conjugal em Porto Velho?", "O valor depende do caso: quantos dias de acompanhamento são necessários, horários, deslocamentos e se há viagens. Por isso, fazemos uma conversa inicial gratuita e sigilosa e apresentamos um orçamento claro antes de começar."],
  ["Quanto tempo demora para localizar uma pessoa?", "Depende das informações disponíveis. Com nome completo e CPF, muitas buscas são concluídas em poucos dias. Com poucos dados, o prazo pode ser maior. Informamos uma estimativa realista já na primeira conversa."],
  ["Preciso me identificar para pedir um orçamento?", "Não. No primeiro contato você pode usar apenas o primeiro nome ou um apelido. Os dados completos só são necessários no momento da contratação."],
  ["O relatório do detetive serve como prova na Justiça?", "O relatório, as fotos e os vídeos obtidos de forma lícita podem ser apresentados pelo seu advogado, e o juiz avalia o valor de cada prova. Por isso, todo o trabalho é feito dentro da lei e documentado com data, hora e local."],
  ["A pessoa investigada vai saber que está sendo investigada?", "O trabalho é planejado para não ser percebido. A discrição faz parte do método, e o resultado é entregue somente a quem contratou."],
  ["Vocês atendem fora de Porto Velho?", "Sim. A base fica em Porto Velho, e atendemos em todo o estado de Rondônia. Buscas de dados e localização de pessoas também podem ser feitas em outros estados."],
  ["Como faço para começar?", "Chame no WhatsApp (69) 99993-8050 ou preencha o formulário de contato do site com um resumo do caso. Um especialista retorna pelo canal que você preferir."],
];

// ---------------------------------------------------------------------------
// BLOG — cada artigo vira /blog/<slug>/
// ---------------------------------------------------------------------------
export const artigos = [
  {
    slug: "sinais-de-infidelidade-quando-procurar-detetive",
    titulo: "Sinais de infidelidade: quando faz sentido procurar um detetive",
    title: "Sinais de Infidelidade: Quando Procurar um Detetive",
    description: "Quais mudanças de comportamento costumam levantar suspeita de traição, por que nenhum sinal prova nada sozinho e como uma investigação conjugal legal funciona.",
    data: "2026-12-03",
    resumo: "Mudança de rotina, celular bloqueado e gastos sem explicação são sinais comuns, mas nenhum deles prova nada sozinho.",
    servico: "investigacao-conjugal",
    blocos: [
      ["p", "A suspeita de traição costuma começar com pequenas mudanças. Com o tempo, elas se acumulam e a dúvida passa a ocupar boa parte do dia. Antes de tomar qualquer decisão, vale entender quais sinais costumam aparecer e o que fazer com eles."],
      ["h2", "Sinais que costumam gerar desconfiança"],
      ["ul", [
        "Mudanças repentinas de horário, com novos compromissos, plantões ou viagens",
        "Celular sempre bloqueado, virado para baixo ou levado para todo lugar",
        "Cuidado maior com a aparência sem um motivo claro",
        "Gastos que não se explicam no cartão ou na conta",
        "Distanciamento, irritação ou falta de interesse em planos a dois",
      ]],
      ["h2", "Nenhum sinal prova traição sozinho"],
      ["p", "Cada um desses comportamentos pode ter outra explicação: pressão no trabalho, problemas de saúde, dificuldades financeiras ou até a preparação de uma surpresa. Tirar conclusões apenas pelos sinais pode gerar brigas injustas, ou fazer você ignorar algo que realmente está acontecendo."],
      ["h2", "O que não fazer"],
      ["p", "Instalar aplicativos espiões, entrar no celular ou nas redes sociais da outra pessoa e seguir alguém por conta própria são atitudes arriscadas. Acessar o dispositivo de outra pessoa sem autorização é crime, e qualquer prova obtida assim pode ser descartada na Justiça."],
      ["h2", "Quando procurar um detetive particular"],
      ["p", "Se a dúvida persiste e está afetando a sua vida, uma investigação conjugal feita dentro da lei traz fatos verificados. O detetive acompanha a rotina em locais públicos, registra o que observa com foto e vídeo e entrega um relatório cronológico. O resultado pode confirmar a suspeita ou trazer a tranquilidade de saber que ela não se confirmou."],
    ],
  },
  {
    slug: "como-localizar-uma-pessoa-pelo-nome",
    titulo: "Como localizar uma pessoa pelo nome: o que é possível e o que é legal",
    title: "Como Localizar uma Pessoa pelo Nome",
    description: "Saiba quais informações ajudam a localizar uma pessoa, o que você pode fazer por conta própria e quando contratar uma busca profissional de endereço e telefone.",
    data: "2026-12-03",
    resumo: "Quais dados ajudam na busca, o que você consegue fazer sozinho e quando vale contratar uma busca profissional.",
    servico: "localizacao-de-pessoas",
    blocos: [
      ["p", "Localizar alguém de quem você só sabe o nome é um dos pedidos mais comuns que um detetive particular recebe. Pode ser um devedor, um parente distante, um ex-sócio ou uma testemunha. A boa notícia é que, com método, a maioria das pessoas pode ser encontrada."],
      ["h2", "Quais informações ajudam"],
      ["ul", [
        "Nome completo, de preferência com o nome da mãe",
        "CPF ou data de nascimento",
        "Último endereço ou bairro conhecido",
        "Cidade de origem, profissão ou local de trabalho",
        "Nomes de parentes, cônjuge ou sócios",
      ]],
      ["p", "Nomes muito comuns geram muitos resultados. Por isso, cada informação extra reduz o tempo e o custo da busca."],
      ["h2", "O que você pode tentar sozinho"],
      ["p", "Pesquisas em buscadores e redes sociais, consulta a processos públicos nos sites dos tribunais e contato com conhecidos em comum são caminhos legítimos. Muitas vezes, eles já trazem uma pista importante."],
      ["h2", "Quando contratar uma busca profissional"],
      ["p", "Quando as tentativas não funcionam, ou quando você precisa de um endereço confirmado para uma cobrança ou para um processo, a busca cadastral profissional cruza fontes lícitas e, se necessário, confirma o endereço em campo. Informações protegidas por sigilo, como dados bancários e registros telefônicos, só podem ser obtidas com ordem judicial."],
    ],
  },
  {
    slug: "caiu-em-golpe-do-pix-o-que-fazer",
    titulo: "Caiu em um golpe do PIX? Veja o que fazer nas primeiras horas",
    title: "Caiu em Golpe do PIX? O Que Fazer Primeiro",
    description: "Passo a passo para quem caiu em golpe do PIX ou do WhatsApp: avisar o banco, pedir o MED, registrar ocorrência, guardar provas e buscar a recuperação do valor.",
    data: "2026-12-03",
    resumo: "As primeiras horas fazem diferença: avise o banco, peça o MED, registre a ocorrência e guarde todas as provas.",
    servico: "golpes-e-fraudes",
    blocos: [
      ["p", "Golpes pelo PIX acontecem rápido, e a sensação de impotência é grande. Mas agir nas primeiras horas aumenta a chance de bloquear o dinheiro e de identificar quem está por trás do golpe."],
      ["h2", "1. Avise o seu banco imediatamente"],
      ["p", "Entre em contato pelos canais oficiais do banco e informe que foi vítima de golpe. Peça a abertura de contestação pelo Mecanismo Especial de Devolução (MED), criado pelo Banco Central para esses casos. O banco do recebedor pode bloquear o valor que ainda estiver na conta."],
      ["h2", "2. Registre o boletim de ocorrência"],
      ["p", "Em Rondônia, o boletim pode ser registrado pela internet na Delegacia Virtual ou presencialmente. Descreva o que aconteceu, com datas, valores, chaves PIX e números de telefone."],
      ["h2", "3. Guarde todas as provas"],
      ["ul", [
        "Prints das conversas, com o número ou perfil visível",
        "Comprovantes das transferências",
        "Links, anúncios e sites usados no golpe",
        "Nomes e dados que apareceram no comprovante do PIX",
      ]],
      ["h2", "4. Busque orientação"],
      ["p", "Com as provas reunidas, um advogado pode avaliar a ação de ressarcimento. Uma investigação particular pode levantar informações lícitas sobre os envolvidos e seus vínculos, que ajudam tanto o inquérito quanto o processo."],
    ],
  },
  {
    slug: "como-contratar-detetive-particular-porto-velho",
    titulo: "Como contratar um detetive particular em Porto Velho com segurança",
    title: "Como Contratar um Detetive Particular em Porto Velho",
    description: "O que verificar antes de contratar um detetive particular em Porto Velho: legalidade, contrato, sigilo, promessas que indicam golpe e como é o orçamento.",
    data: "2026-12-03",
    resumo: "O que verificar antes de contratar: legalidade, contrato, sigilo e promessas que indicam golpe.",
    servico: null,
    blocos: [
      ["p", "Contratar um detetive particular costuma acontecer em um momento delicado. Por isso, vale saber o que observar para escolher um profissional sério e evitar dor de cabeça."],
      ["h2", "Desconfie de promessas impossíveis"],
      ["p", "Quem promete acesso ao WhatsApp, ao celular, a senhas ou a extratos bancários de outra pessoa está oferecendo um crime, ou aplicando um golpe. Um detetive particular sério trabalha com observação em locais públicos, pesquisa em fontes lícitas e análise de informações."],
      ["h2", "Exija contrato por escrito"],
      ["p", "A Lei nº 13.432/2017 prevê que o detetive formalize o serviço em contrato, com o objetivo da investigação, o prazo, os honorários e a forma de entrega do relatório. Isso protege você e o profissional."],
      ["h2", "Pergunte como o sigilo é garantido"],
      ["p", "Entenda quem terá acesso às informações, como o relatório será entregue e o que acontece com os dados depois do caso encerrado. O tratamento deve seguir a Lei Geral de Proteção de Dados."],
      ["h2", "Peça um orçamento claro"],
      ["p", "O valor depende do tipo de investigação, da quantidade de dias e dos deslocamentos. Um bom orçamento explica o que está incluído e evita cobranças surpresa durante o trabalho."],
    ],
  },
];
