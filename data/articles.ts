// data/articles.ts

export type Article = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;

  // data para ordenar (ISO)
  dateISO: string; // ex: "2026-02-16"

  // data para exibir (humana)
  dateLabel: string; // ex: "16 FEV 2026"

  category: string; // ex: "Ciência & Experiência"
  readTime?: string;

  coverImage?: string; // "/images/articles/intestino-cerebro.jpg"
  contentHtml: string; // HTML pronto (como você já faz)
};

export const articles: Article[] = [
  {
    id: 1,
    slug: "microbiota-e-inflamacao-cronica",
    title: "Microbiota e inflamação crônica",
    excerpt:
      "O que a ciência tem mostrado — e onde ainda existe exagero. Um tema que pede curiosidade e prudência.",
    dateISO: "2026-02-16",
    dateLabel: "16 FEV 2026",
    category: "Integração",
    readTime: "7 min de leitura",
    coverImage: "/images/articles/microbiota-inflamacao.jpg",
    contentHtml: `
      <p>Nos últimos anos, a microbiota intestinal ganhou destaque tanto na pesquisa científica quanto na cultura popular. Entre evidências sólidas e promessas exageradas, o tema pede um olhar equilibrado.</p>

      <h3>O que a ciência realmente mostra</h3>
      <p>A microbiota — conjunto de microrganismos que habitam nosso trato digestivo — desempenha papéis importantes na digestão, imunidade, produção de neurotransmissores e regulação inflamatória. Estudos mostram conexões entre desequilíbrio microbiano (disbiose) e condições como síndrome do intestino irritável, obesidade, diabetes tipo 2 e até transtornos de humor.</p>

      <p>Porém, a maior parte das descobertas ainda está em fase inicial. Correlação não é causalidade, e o que funciona em camundongos nem sempre se traduz para humanos da mesma forma.</p>

      <h3>Onde existe exagero</h3>
      <p>O mercado de suplementos probióticos, testes de microbiota e "protocolos de reset intestinal" cresce exponencialmente — muitas vezes sem respaldo científico robusto. Não existe uma "microbiota ideal" universal, e a individualidade biológica é enorme.</p>

      <p>Prometer cura para doenças complexas apenas com modulação da flora intestinal é simplificar demais. A saúde é multifatorial.</p>

      <h3>O que fazer na prática</h3>
      <p>Mais importante que buscar a "bactéria perfeita" é cuidar do terreno: alimentação variada e rica em fibras, sono adequado, manejo de estresse, movimento regular e evitar uso desnecessário de antibióticos.</p>

      <p>Quando há sintomas persistentes — como distensão, dor abdominal, alteração de trânsito intestinal, fadiga inexplicada — vale investigar com acompanhamento médico criterioso. Mas sempre com prudência: o intestino é parte da história, não a história toda.</p>

      <h3>Uma nota final</h3>
      <p>A microbiota é fascinante e promissora. Mas exige humildade científica: reconhecer o que sabemos, o que suspeitamos e o que ainda é nebuloso. O equilíbrio está entre a curiosidade genuína e a cautela contra modismos.</p>
    `,
  },

  {
    id: 2,
    slug: "prevencao-que-funciona-de-verdade",
    title: "Prevenção que funciona (de verdade)",
    excerpt:
      "Menos promessas e mais consistência: sono, movimento possível, alimentação e acompanhamento quando necessário.",
    dateISO: "2026-02-14",
    dateLabel: "14 FEV 2026",
    category: "Vida real",
    readTime: "6 min de leitura",
    coverImage: "/images/articles/prevencao-real.jpg",
    contentHtml: `
      <p>Prevenção virou palavra de marketing. Todo mundo fala, poucos explicam o que realmente significa — e o que funciona de verdade, sem exageros.</p>

      <h3>O básico funciona (mas não vende)</h3>
      <p>A base da prevenção é simples e conhecida: sono adequado, movimento regular, alimentação equilibrada e acompanhamento médico quando necessário. Nada disso é sexy. Nada disso promete resultados em 21 dias. Mas é o que sustenta saúde a longo prazo.</p>

      <p>Dormir 7-8 horas por noite reduz risco cardiovascular, melhora imunidade e regula metabolismo. Caminhar 30 minutos por dia diminui mortalidade por todas as causas. Comer comida de verdade — sem neuras, sem modismos — protege contra doenças crônicas.</p>

      <h3>O que não é prevenção</h3>
      <p>Fazer 50 exames por ano sem indicação clínica não é prevenção — é ansiedade disfarçada de cuidado. Tomar 20 suplementos sem deficiência comprovada não previne nada — só encarece urina e sobrecarrega fígado.</p>

      <p>Prevenção não é acumular informação nem seguir influenciadores de saúde. É construir rotina sustentável, com escolhas consistentes e realistas.</p>

      <h3>O papel do acompanhamento médico</h3>
      <p>Check-ups anuais fazem sentido em faixas etárias específicas, com histórico familiar relevante ou fatores de risco identificados. O resto pode ser contraproducente: gera achados incidentais, exames em cascata e intervenções desnecessárias.</p>

      <p>O acompanhamento inteligente é aquele que ouve, contextualiza e propõe intervenções quando há benefício real — não por protocolo industrial de saúde.</p>

      <h3>Consistência importa mais que perfeição</h3>
      <p>Não precisa ser atleta, vegano ou zen. Precisa ser consistente dentro do possível. A pessoa que caminha 3x por semana há 10 anos está mais protegida que aquela que faz crossfit obsessivamente por 6 meses e para.</p>

      <p>Prevenção real é menos empolgante e mais cotidiana. Mas é o que, de fato, faz diferença.</p>
    `,
  },

  {
    id: 3,
    slug: "saude-mental-e-corpo-fronteira-borrada",
    title: "Saúde mental e corpo: a fronteira borrada",
    excerpt:
      "Ansiedade, dor, fadiga e intestino: quando o sintoma é físico, mas a história é inteira.",
    dateISO: "2026-02-12",
    dateLabel: "12 FEV 2026",
    category: "Integração",
    readTime: "8 min de leitura",
    coverImage: "/images/articles/saude-mental-corpo.jpg",
    contentHtml: `
      <p>A medicina ocidental moderna passou séculos separando corpo e mente. Essa divisão foi útil em certos contextos — mas também criou zonas cinzentas onde sintomas físicos são desqualificados como "psicológicos", e sofrimento emocional é ignorado como "frescura".</p>

      <h3>Quando o corpo fala por emoções</h3>
      <p>Dor de cabeça tensional, palpitações, dor abdominal recorrente, fadiga crônica sem causa aparente, insônia, tensão muscular persistente: muitas vezes, o corpo está expressando o que a mente não consegue nomear — ou o que a rotina não permite processar.</p>

      <p>Isso não significa que o sintoma seja "inventado". É real. Mas a origem pode estar em estresse acumulado, trauma não elaborado, exaustão emocional crônica ou simplesmente sobrecarga.</p>

      <h3>Quando a emoção vira doença física</h3>
      <p>Ansiedade crônica aumenta inflamação sistêmica, altera microbiota intestinal, piora doenças autoimunes e aumenta risco cardiovascular. Depressão está associada a maior incidência de diabetes, obesidade e doenças neurodegenerativas.</p>

      <p>A mente não está "fora" do corpo. Ela é parte integral dele — e age sobre todos os sistemas: nervoso, imune, endócrino, digestivo.</p>

      <h3>O desafio do diagnóstico integrado</h3>
      <p>Nem tudo é psicossomático, mas nem tudo é puramente orgânico. O desafio está em não reduzir o sintoma a uma única causa — e nem ignorá-lo por não caber em exames laboratoriais.</p>

      <p>Uma abordagem inteligente escuta o corpo todo, a rotina, o contexto emocional, os vínculos, o sono, o trabalho. E trata o que precisa ser tratado — seja com medicação, terapia, mudança de hábitos ou todas essas coisas juntas.</p>

      <h3>O intestino como exemplo</h3>
      <p>Problemas digestivos funcionais (como síndrome do intestino irritável) são um exemplo clássico dessa integração. Há componentes inflamatórios, alterações de motilidade, sensibilidade visceral aumentada — mas também há forte conexão com ansiedade, trauma e estresse crônico.</p>

      <p>Tratar apenas o intestino ou apenas a mente raramente resolve. É preciso olhar para o sistema todo.</p>

      <h3>Cuidado que funciona</h3>
      <p>Cuidar da saúde mental é cuidar do corpo. Dormir bem, ter suporte emocional, praticar alguma forma de movimento consciente (yoga, caminhada, dança), reduzir carga de estresse quando possível — tudo isso tem efeito mensurável na biologia.</p>

      <p>A fronteira entre "físico" e "mental" é artificial. O corpo é um só. A história também.</p>
    `,
  },

  {
    id: 4,
    slug: "exames-quando-pedir-quando-evitar",
    title: "Exames: quando pedir, quando evitar",
    excerpt:
      "Tecnologia é ferramenta. O desafio é saber o momento certo — e não transformar saúde em check-list infinito.",
    dateISO: "2026-02-10",
    dateLabel: "10 FEV 2026",
    category: "Bom senso médico",
    readTime: "7 min de leitura",
    coverImage: "/images/articles/exames-momento-certo.jpg",
    contentHtml: `
      <p>Vivemos na era da medicina defensiva e da ansiedade diagnóstica. Quanto mais tecnologia, mais exames. Quanto mais exames, mais achados incidentais. Quanto mais achados, mais intervenções — nem sempre necessárias.</p>

      <h3>O problema do "quanto mais, melhor"</h3>
      <p>Existe uma crença moderna de que fazer muitos exames é sinônimo de cuidado. Na prática, exames sem indicação clínica geram mais problemas que soluções: resultados falso-positivos, procedimentos invasivos desnecessários, custos emocionais e financeiros.</p>

      <p>Um nódulo benigno de tireoide que nunca causaria sintoma vira cirurgia. Uma alteração discreta no PSA vira biópsia de próstata sem necessidade. Um achado casual na ressonância vira ansiedade crônica.</p>

      <h3>Quando o exame faz sentido</h3>
      <p>Exames devem ser pedidos quando:</p>
      <ul>
        <li>Há sintomas que precisam ser investigados</li>
        <li>Existe histórico familiar relevante e rastreamento é indicado</li>
        <li>Há fatores de risco específicos (tabagismo, obesidade, hipertensão)</li>
        <li>O resultado vai mudar conduta — seja para tratar, acompanhar ou tranquilizar com embasamento</li>
      </ul>

      <p>Fora dessas situações, a maioria dos exames é opcional — ou até prejudicial.</p>

      <h3>Rastreamento: nem tudo precisa ser rastreado</h3>
      <p>Rastreamento de câncer, por exemplo, só faz sentido quando há evidência de que detectar precocemente melhora desfecho. Mamografia após os 50 anos? Sim, há benefício comprovado. Tomografia de corpo inteiro anual em pessoas jovens e saudáveis? Não há benefício — e pode causar dano.</p>

      <p>O mesmo vale para exames genéticos, ressonâncias "de rotina", dosagens hormonais sem sintomas. Nem tudo que pode ser medido deve ser medido.</p>

      <h3>O papel da conversa</h3>
      <p>Antes de pedir qualquer exame, vale perguntar: "O que vamos fazer com esse resultado?". Se a resposta for "nada" ou "não sei", talvez o exame não precise ser feito agora.</p>

      <p>Às vezes, o melhor cuidado é explicar por que determinado exame não é necessário — e evitar uma cascata de intervenções desnecessárias.</p>

      <h3>Tecnologia como ferramenta, não como fim</h3>
      <p>A tecnologia é poderosa quando usada no momento certo, para as pessoas certas, com as perguntas certas. Fora disso, vira ruído — e às vezes, iatrogenia.</p>

      <p>Cuidar da saúde não é fazer check-list infinito de exames. É ouvir, contextualizar e intervir com sabedoria.</p>
    `,
  },

  {
    id: 5,
    slug: "envelhecer-sem-medicalizar-a-vida",
    title: "Envelhecer sem medicalizar a vida",
    excerpt:
      "Envelhecer não é doença. O cuidado inteligente respeita limites, metas e prioridades reais.",
    dateISO: "2026-02-08",
    dateLabel: "08 FEV 2026",
    category: "Medicina & tempo",
    readTime: "8 min de leitura",
    coverImage: "/images/articles/envelhecer-sem-medicalizar.jpg",
    contentHtml: `
      <p>Há uma tendência moderna de transformar o envelhecimento em doença. Cada ruga precisa de procedimento. Cada esquecimento vira suspeita de Alzheimer. Cada dor nas costas vira ressonância e cirurgia preventiva.</p>

      <p>Mas envelhecer não é patologia. É processo natural — e merece ser vivido com dignidade, autonomia e bom senso.</p>

      <h3>O que é medicalização</h3>
      <p>Medicalizar é transformar aspectos normais da vida em problemas médicos que "precisam" ser tratados. No envelhecimento, isso se traduz em:</p>
      <ul>
        <li>Prescrever múltiplos medicamentos para "prevenir" doenças que talvez nunca aconteçam</li>
        <li>Fazer exames invasivos em pessoas muito idosas sem considerar se o resultado mudaria conduta</li>
        <li>Tratar números (colesterol, glicemia, pressão) sem olhar para o contexto da pessoa</li>
        <li>Prometer "reversão do envelhecimento" com protocolos milagrosos</li>
      </ul>

      <h3>O que realmente importa</h3>
      <p>Qualidade de vida na maturidade não vem de 15 medicamentos ou check-ups mensais. Vem de:</p>
      <ul>
        <li><strong>Autonomia funcional:</strong> conseguir fazer as atividades que importam (caminhar, subir escada, cuidar de si)</li>
        <li><strong>Vínculos:</strong> família, amigos, comunidade</li>
        <li><strong>Propósito:</strong> ter motivo para acordar, se movimentar, se interessar</li>
        <li><strong>Manejo de dor e sintomas:</strong> quando existem, tratar com cuidado e sem exagero</li>
        <li><strong>Sono e movimento possível:</strong> o básico bem feito</li>
      </ul>

      <h3>Quando tratar, quando não tratar</h3>
      <p>Nem tudo precisa ser tratado. Uma pressão de 140/90 em alguém de 85 anos pode não precisar de medicação — especialmente se causar tonturas e risco de queda. Um colesterol de 220 em alguém de 80 anos sem doença cardiovascular prévia raramente justifica estatina.</p>

      <p>O cuidado inteligente pergunta: "Esse tratamento vai melhorar a vida dessa pessoa? Ou só vai adicionar remédio, efeito colateral e consulta?"</p>

      <h3>Metas realistas</h3>
      <p>Na maturidade, metas de saúde precisam ser individualizadas. Não adianta perseguir "corpo de jovem" ou "cérebro de 30 anos". O objetivo é viver bem dentro das possibilidades reais — com conforto, dignidade e autonomia.</p>

      <p>Isso pode significar aceitar limitações, priorizar o que importa e evitar intervenções agressivas que prometem ganhos marginais com custos desproporcionais.</p>

      <h3>O papel da medicina</h3>
      <p>A medicina deve acompanhar — não dominar — o envelhecimento. Tratar o que causa sofrimento real. Prevenir o que tem evidência sólida. E respeitar escolhas, limites e prioridades da pessoa.</p>

      <p>Envelhecer é humano. Medicalizar demais, nem sempre.</p>
    `,
  },

  {
    id: 6,
    slug: "leituras-notas-observacoes-consultorio",
    title: "Leituras, notas e observações do consultório",
    excerpt:
      "Textos curtos sobre cotidiano, escolhas e aquilo que a prática clínica ensina com o passar dos anos.",
    dateISO: "2026-02-05",
    dateLabel: "05 FEV 2026",
    category: "Caderno",
    readTime: "5 min de leitura",
    coverImage: "/images/articles/caderno-consultorio.jpg",
    contentHtml: `
      <p>Este é um espaço de anotações — fragmentos do cotidiano clínico, reflexões sobre escolhas, pequenas observações que se acumulam com os anos de prática.</p>

      <h3>Sobre ouvir</h3>
      <p>Aprendi que a maior parte das vezes, as pessoas já sabem o que está errado. Não precisam de diagnóstico complexo — precisam de espaço para falar sem pressa, sem julgamento.</p>

      <p>Quando alguém diz "não durmo bem", quase sempre há uma história por trás. Trabalho excessivo. Preocupação com filho. Luto não elaborado. A insônia é consequência, não causa.</p>

      <h3>Sobre escolhas</h3>
      <p>Ninguém muda por bronca. Ninguém adere a tratamento por medo. Mudança real vem quando a pessoa entende o porquê, sente que é possível e tem suporte no caminho.</p>

      <p>Prescrever "faça exercício" sem perguntar "o que é possível para você?" é perda de tempo. O ideal é inimigo do possível.</p>

      <h3>Sobre tempo</h3>
      <p>A medicina rápida é eficiente para trauma, infecção aguda, emergência. Mas para doenças crônicas, para prevenção, para qualidade de vida — é preciso tempo. Tempo para ouvir, para observar, para ajustar.</p>

      <p>Consulta de 15 minutos resolve burocracia. Não resolve vida.</p>

      <h3>Sobre incerteza</h3>
      <p>Aprendi a dizer "não sei" com mais frequência. Não sei se esse sintoma vai sumir sozinho ou virar algo maior. Não sei se esse exame vai ajudar ou só gerar ansiedade. Não sei se esse tratamento vai funcionar para você especificamente.</p>

      <p>Medicina não é ciência exata. É ciência possível — com margem de erro, individualidade e humildade.</p>

      <h3>Sobre o básico</h3>
      <p>Depois de anos, continuo voltando ao básico: sono, comida, movimento, vínculos. Não porque é simplista — mas porque funciona. E porque é o que a maioria das pessoas negligencia enquanto busca soluções complexas.</p>

      <p>O básico não vende. Não promete milagre. Mas sustenta.</p>

      <h3>Sobre presença</h3>
      <p>No fim, medicina é relação. Não é só técnica, protocolo, exame. É estar presente. É olhar nos olhos. É perceber quando algo não foi dito. É criar espaço para que a pessoa se sinta vista — não como número, não como patologia, mas como gente.</p>

      <p>Isso não cabe em prontuário eletrônico. Mas é o que faz diferença.</p>
    `,
  },
];

// Helpers
export function getArticleBySlug(slug: string): Article | null {
  const normalized = slug?.trim().toLowerCase();
  return articles.find((a) => a.slug.trim().toLowerCase() === normalized) ?? null;
}

export function getArticlesSorted(): Article[] {
  return [...articles].sort((a, b) => Date.parse(b.dateISO) - Date.parse(a.dateISO));
}