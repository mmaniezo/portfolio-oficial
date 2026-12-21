import photo from '../assets/profile/rafael-recorte.webp'

/**
 * Textos da apresentação (Home). Poucas palavras, muito impacto.
 * RASCUNHO: o Rafael revisa e troca pelo texto dele.
 */
export const profile = {
  firstName: 'Rafael',
  lastName: 'Maniezo',
  /** A frase que define: visão computacional, previsão e automação com IA, dos projetos e do estágio. */
  intro: 'Crio software que enxerga, prevê e automatiza.',
  role: 'Engenharia de Software na FIAP.',
  /**
   * Foto de perfil recortada (fundo transparente, 960 x 1153): o busto entra na composição do nome.
   * As medidas do rosto e da orelha no Hero.module.css são deste recorte. Sem ela, aparece o monograma.
   */
  photo: photo as string | undefined,
  email: 'rafael.monaco.maniezo@gmail.com',
  links: {
    github: 'https://github.com/mmaniezo',
    linkedin: 'https://www.linkedin.com/in/rafaelmmaniezo',
  },
}
