/*
  CONTEÚDO DO PORTFÓLIO
  ---------------------
  Este é o único arquivo que precisa ser editado para trocar textos e projetos.
  Todo o conteúdo abaixo é EXEMPLO: substitua pelos dados reais.

  Capas dos projetos:
  - Para usar uma imagem, coloque o arquivo em assets/img/ e preencha `image`.
    Exemplo: image: "assets/img/cafe-candeia.jpg"
  - Sem `image`, o site desenha uma capa geométrica a partir de `cover`.
    pattern: "arch" | "circles" | "stripes" | "blocks"
    palette: [fundo, cor A, cor B, cor C]
*/
window.PORTFOLIO = {
  name: "Seu Nome",
  role: "Designer visual",
  city: "Natal, RN",
  availability: "Disponível para projetos a partir de janeiro",
  intro:
    "Crio identidades visuais, material editorial e campanhas para marcas pequenas que querem parecer exatamente o que são.",

  about: {
    statement:
      "Acredito que bom design é aquele que o cliente consegue usar sozinho no dia seguinte à entrega.",
    paragraphs: [
      "Sou designer há oito anos, com foco em identidade visual e design editorial. Comecei em uma gráfica de bairro, onde aprendi que um layout bonito que não imprime direito não serve para nada.",
      "Hoje trabalho com negócios locais, editoras independentes e produtores culturais. Cada projeto começa com uma conversa longa sobre o que a marca faz, para quem e onde ela vai aparecer.",
    ],
    services: [
      "Identidade visual",
      "Design editorial",
      "Cartazes e campanhas",
      "Embalagens",
      "Sinalização",
    ],
    tools: "Figma, Illustrator, InDesign, Procreate",
  },

  contact: {
    email: "ola@seunome.com",
    links: [
      { label: "Instagram", url: "https://instagram.com/" },
      { label: "Behance", url: "https://behance.net/" },
      { label: "LinkedIn", url: "https://linkedin.com/" },
    ],
  },

  projects: [
    {
      title: "Café Candeia",
      kind: "Identidade visual",
      year: "2025",
      client: "Café Candeia",
      role: "Identidade, papelaria, sinalização",
      tools: "Illustrator, Figma",
      summary:
        "Marca para uma cafeteria de bairro que queria sair do marrom-e-bege de sempre.",
      text: [
        "O ponto de partida foi a luz amarela das candeias que dão nome ao lugar. O símbolo é um arco simples que funciona como porta, janela e sol nascente.",
        "Entreguei um manual curto, de quatro páginas, para a equipe aplicar a marca em copos, cardápios e na placa da fachada.",
      ],
      image: "",
      cover: { pattern: "arch", palette: ["#F49F1F", "#243F8B", "#FBFCFF", "#14234F"] },
    },
    {
      title: "Revista Maré",
      kind: "Design editorial",
      year: "2025",
      client: "Coletivo Maré",
      role: "Projeto gráfico e diagramação",
      tools: "InDesign",
      summary:
        "Projeto gráfico de uma revista trimestral sobre cultura e pesca artesanal no litoral.",
      text: [
        "Uma grade de seis colunas com margens generosas e títulos que quebram a grade de propósito, como a linha d'água em uma foto.",
        "A revista foi impressa em papel offset com duas cores, o que definiu a paleta desde o início.",
      ],
      image: "",
      cover: { pattern: "stripes", palette: ["#DCE5F7", "#243F8B", "#F49F1F", "#14234F"] },
    },
    {
      title: "Feira do Mangue",
      kind: "Cartazes e campanha",
      year: "2024",
      client: "Associação de Produtores",
      role: "Direção de arte, cartazes, redes sociais",
      tools: "Illustrator, Procreate",
      summary:
        "Campanha da feira anual de produtores com cartazes lambe-lambe e peças para redes.",
      text: [
        "Cada edição ganhou um cartaz em formato de módulos que podem ser recombinados. A mesma arte vira post, banner e fachada.",
      ],
      image: "",
      cover: { pattern: "blocks", seed: 1, palette: ["#243F8B", "#F49F1F", "#FBFCFF", "#5B7BD1"] },
    },
    {
      title: "Atlas de Sal",
      kind: "Embalagem",
      year: "2024",
      client: "Salina Boa Vista",
      role: "Ilustração e design de embalagem",
      tools: "Procreate, Illustrator",
      summary:
        "Linha de sal marinho artesanal com ilustrações das etapas da colheita.",
      text: [
        "Três rótulos, três momentos do dia na salina. As ilustrações foram desenhadas à mão e vetorizadas para impressão em papel kraft.",
      ],
      image: "",
      cover: { pattern: "circles", palette: ["#FBFCFF", "#243F8B", "#F49F1F", "#5B7BD1"] },
    },
    {
      title: "Ônibus 42",
      kind: "Sinalização",
      year: "2023",
      client: "Projeto de extensão universitária",
      role: "Sistema de sinalização para pontos de ônibus",
      tools: "Illustrator",
      summary:
        "Sinalização para uma linha de ônibus que atravessa quatro bairros e ninguém sabia onde parava.",
      text: [
        "Um sistema de pictogramas e cores por bairro, testado com moradores antes de ir para a rua. A leitura precisa funcionar a dez metros, em movimento.",
      ],
      image: "",
      cover: { pattern: "blocks", seed: 3, palette: ["#14234F", "#F49F1F", "#5B7BD1", "#FBFCFF"] },
    },
    {
      title: "Casa Ruiva",
      kind: "Identidade visual",
      year: "2023",
      client: "Casa Ruiva Móveis",
      role: "Identidade e catálogo",
      tools: "Figma, InDesign",
      summary:
        "Marca e catálogo de uma marcenaria que faz móveis sob medida.",
      text: [
        "O logotipo é desenhado com as mesmas juntas que a marcenaria usa. O catálogo mostra o móvel inteiro e depois o detalhe da madeira, sempre nessa ordem.",
      ],
      image: "",
      cover: { pattern: "arch", palette: ["#243F8B", "#FBFCFF", "#F49F1F", "#14234F"] },
    },
  ],
};
