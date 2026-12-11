export type FraseDoDia = {
  text: string;
  author: string;
  source: string;
};

/** Frases estoicas sobre estudo (tradução livre). A do dia é escolhida pela data, igual para todos. */
export const FRASES_DO_DIA: readonly FraseDoDia[] = [
  {
    text: 'É impossível aprender aquilo que se acredita já saber.',
    author: 'Epicteto',
    source: 'Discursos, 2.17',
  },
  {
    text: 'Não é que tenhamos pouco tempo, é que desperdiçamos muito dele.',
    author: 'Sêneca',
    source: 'Sobre a brevidade da vida, 1',
  },
  {
    text: 'Enquanto ensinamos, aprendemos.',
    author: 'Sêneca',
    source: 'Cartas a Lucílio, 7',
  },
  {
    text: 'Devemos aprender a viver durante a vida inteira.',
    author: 'Sêneca',
    source: 'Sobre a brevidade da vida, 7',
  },
  {
    text: 'O obstáculo à ação faz avançar a ação. O que está no caminho se torna o caminho.',
    author: 'Marco Aurélio',
    source: 'Meditações, 5.20',
  },
  {
    text: 'Quem está em toda parte não está em lugar nenhum: a abundância de livros distrai.',
    author: 'Sêneca',
    source: 'Cartas a Lucílio, 2',
  },
  {
    text: 'Antes, diga a si mesmo quem você quer ser; depois, faça o que precisa ser feito.',
    author: 'Epicteto',
    source: 'Discursos, 3.23',
  },
  {
    text: 'Se quer progredir, aceite parecer ignorante naquilo que ainda não domina.',
    author: 'Epicteto',
    source: 'Encheirídion, 13',
  },
  {
    text: 'Reivindique a si mesmo: junte e guarde o tempo que até agora lhe era levado.',
    author: 'Sêneca',
    source: 'Cartas a Lucílio, 1',
  },
  {
    text: 'Pare de divagar: faça o que está diante de você agora, com atenção total.',
    author: 'Marco Aurélio',
    source: 'Meditações, 2.5',
  },
];

/** Escolhe a frase do dia a partir da data local (muda à meia-noite). */
export function fraseDoDia(date = new Date()): FraseDoDia {
  const day = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000);
  return FRASES_DO_DIA[day % FRASES_DO_DIA.length];
}

/** Data local no formato YYYY-MM-DD. */
export function hojeLocal(date = new Date()): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${p(date.getMonth() + 1)}-${p(date.getDate())}`;
}
