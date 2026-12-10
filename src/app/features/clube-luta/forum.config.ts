/**
 * Fórum de cada vídeo = uma Discussion do repositório público studiofulldev/clube-da-luta-forum
 * (via giscus.app). Precisa ser público: o giscus não funciona com repositório privado.
 * Para trocar de repositório, gere os IDs em https://giscus.app/pt.
 */
export const FORUM_CONFIG = {
  repo: 'studiofulldev/clube-da-luta-forum',
  repoId: 'R_kgDOWOPjgQ',
  category: 'Announcements',
  categoryId: 'DIC_kwDOWOPjgc4DNIoB',
  // Tema próprio (public/giscus-clube.css), publicado no repositório do fórum. O giscus só aceita
  // tema por HTTPS, então vai pelo jsDelivr, que funciona também no ambiente local.
  themeUrl: 'https://cdn.jsdelivr.net/gh/studiofulldev/clube-da-luta-forum@main/giscus-clube.css',
};
