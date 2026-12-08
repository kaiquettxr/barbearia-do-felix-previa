/* ==========================================================================
   Barbearia do Felix — conteúdo editável
   Tudo o que muda com frequência (links, preços, planos) fica neste arquivo.
   Fonte dos valores: Bom Barbeiro (bombarbeiro.com.br/barbearia-do-felix),
   consultado em 8 de dezembro de 2026.
   ========================================================================== */

window.FELIX = {
  consulta: "8 de dezembro de 2026",

  links: {
    agendar: "https://www.bombarbeiro.com.br/barbearia-do-felix/agendar",
    assinaturas: "https://www.bombarbeiro.com.br/barbearia-do-felix/assinaturas",
    pacotes: "https://www.bombarbeiro.com.br/barbearia-do-felix/pacotes",
    instagram: "https://www.instagram.com/_barbeariadofelix_/",
    whatsappNumero: "5521983872679"
  },

  unidades: [
    { id: "floriano", nome: "Floriano" },
    { id: "truck", nome: "Barber Truck" },
    { id: "herdy", nome: "Herdy" }
  ],

  /* Cada serviço: [nome, preço, duração em minutos (ou null), descrição (ou ""), "a partir de"?] */
  servicos: {
    floriano: {
      nota: "",
      grupos: [
        { titulo: "Cabelo", itens: [
          ["Cabelo", "50,00", 40, "", false],
          ["Corte simples", "19,90", 10, "Um pente no cabelo todo.", true],
          ["Corte kids", "55,00", 40, "", false]
        ]},
        { titulo: "Barba", itens: [
          ["Barba", "40,00", 30, "", false],
          ["Barba + acabamento", "45,00", 30, "", false],
          ["Camuflagem de barba", "20,00", 30, "", false]
        ]},
        { titulo: "Combos", itens: [
          ["Cabelo + barba", "65,00", 50, "", false],
          ["Cabelo + barba + sobrancelha", "70,00", 50, "", false],
          ["Cabelo + sobrancelha", "60,00", 40, "", false],
          ["Cabelo simples + barba", "55,00", 50, "Corte com um pente e qualquer tipo de barba.", false]
        ]},
        { titulo: "Tratamentos e detalhes", itens: [
          ["Realinhamento capilar", "80,00", 30, "Reduz o volume e devolve brilho e movimento aos fios.", true],
          ["Realinhamento capilar (topo)", "60,00", 30, "", false],
          ["Platinado", "110,00", 30, "", false],
          ["Hidratação", "20,00", 10, "", false],
          ["Sobrancelha", "15,00", 10, "", false],
          ["Depilação de nariz", "20,00", 10, "", false],
          ["Acabamento", "10,00", 10, "", false]
        ]}
      ]
    },
    truck: {
      nota: "No Barber Truck, a epilação de nariz aparece no agendamento sem valor definido: consulte na unidade.",
      grupos: [
        { titulo: "Cabelo", itens: [
          ["Corte", "45,00", 40, "Corte de cabelo masculino.", false],
          ["Corte simples", "19,90", 10, "Corte uniforme, de baixa manutenção.", false],
          ["Corte kids", "50,00", 40, "Feito com paciência, no ritmo das crianças.", false]
        ]},
        { titulo: "Barba", itens: [
          ["Barba", "35,00", 25, "Do clássico ao moderno, com desenho que valoriza o rosto.", false],
          ["Camuflagem", "20,00", 10, "", false]
        ]},
        { titulo: "Combos", itens: [
          ["Cabelo + barba", "60,00", 50, "", false],
          ["Cabelo + barba + sobrancelha", "70,00", 60, "", false],
          ["Cabelo + sobrancelha", "55,00", 40, "", false],
          ["Cabelo simples + barba", "50,00", 35, "", false],
          ["Acabamento e barba", "40,00", 30, "", false]
        ]},
        { titulo: "Tratamentos e detalhes", itens: [
          ["Realinhamento capilar", "60,00", 30, "", false],
          ["Sobrancelha", "15,00", 10, "Design de sobrancelha.", false],
          ["Acabamento", "10,00", 30, "Alinha os contornos do cabelo e da barba entre um corte e outro.", false]
        ]}
      ]
    },
    herdy: {
      nota: "Na Herdy, o agendamento não informa a duração de cada serviço de forma consistente; por isso ela não aparece aqui.",
      grupos: [
        { titulo: "Cabelo", itens: [
          ["Corte", "55,00", null, "Corte de cabelo masculino.", false],
          ["Corte simples", "19,90", null, "Corte uniforme, de baixa manutenção.", false],
          ["Corte kids", "65,00", null, "Feito com paciência, no ritmo das crianças.", true]
        ]},
        { titulo: "Barba", itens: [
          ["Barba", "40,00", null, "Do clássico ao moderno, com desenho que valoriza o rosto.", false],
          ["Barboterapia com vapor de ozônio", "20,00", null, "Toalhas quentes e óleos essenciais para um barbear mais confortável.", true],
          ["Camuflagem", "20,00", null, "", false]
        ]},
        { titulo: "Combos", itens: [
          ["Cabelo + barba", "70,00", null, "", true],
          ["Cabelo + barba + sobrancelha", "75,00", null, "", true],
          ["Cabelo + sobrancelha", "60,00", null, "", true],
          ["Cabelo simples + barba", "60,00", null, "", true],
          ["Barba + acabamento", "60,00", null, "", true],
          ["Epilação de nariz e orelha", "30,00", null, "", true]
        ]},
        { titulo: "Tratamentos e detalhes", itens: [
          ["Realinhamento capilar completo", "80,00", null, "Laterais e topo: tira o volume e dá brilho.", true],
          ["Realinhamento capilar", "60,00", null, "", false],
          ["Texturização capilar", "60,00", null, "Reduz o volume e hidrata os fios.", true],
          ["Hidratação", "20,00", null, "", false],
          ["Sobrancelha", "15,00", null, "Design de sobrancelha.", false],
          ["Epilação de nariz", "20,00", null, "Com cera.", true],
          ["Epilação de orelha", "20,00", null, "", true],
          ["Acabamento", "15,00", null, "", false]
        ]}
      ]
    }
  },

  /* Planos: [nome, preço, período, descrição, regra] */
  planos: {
    floriano: {
      assinaturas: [
        ["Régua infinita", "89,90", "por mês", "Você paga uma vez e corta o cabelo quantas vezes quiser.", "Cortes ilimitados no mês"],
        ["Barba ilimitada", "89,90", "por mês", "Faça a barba quantas vezes quiser.", "Válido de segunda a sábado"],
        ["Cabelo e barba sempre alinhados", "129,90", "por mês", "Corte o cabelo e faça a barba quantas vezes quiser.", "Cabelo e barba ilimitados no mês"]
      ],
      pacotes: [
        ["Barba na régua", "90,00", "4 barbas", "Válido por 30 dias, de segunda a quinta."],
        ["Plano básico", "120,00", "4 cortes de cabelo", "Válido por 30 dias."],
        ["Corte simples + barba", "140,00", "4 atendimentos", "Raspar tudo ou um pente, com barba. Válido por 30 dias, de segunda a quinta."],
        ["Corte + sobrancelha", "140,00", "4 atendimentos", "Válido por 30 dias."],
        ["Plano premium", "180,00", "4 × cabelo + barba + sobrancelha", "Válido por 30 dias."]
      ],
      nota: ""
    },
    truck: {
      assinaturas: [
        ["Sempre alinhado", "79,90", "por mês", "Corte ilimitado no Barber Truck.", "Válido de segunda a sábado"],
        ["Barba ilimitada", "79,90", "por mês", "Faça a barba quantas vezes quiser.", "Válido de segunda a sábado"],
        ["Cabelo e barba sempre na régua", "119,90", "por mês", "Cabelo e barba quantas vezes quiser.", "Válido de segunda a sábado"]
      ],
      pacotes: [],
      nota: ""
    },
    herdy: {
      assinaturas: [],
      pacotes: [],
      nota: "Na data da consulta, o agendamento da Herdy não listava assinaturas. Os pacotes disponíveis aparecem no Bom Barbeiro ao escolher a unidade. Você também pode perguntar pelo WhatsApp."
    }
  }
};
