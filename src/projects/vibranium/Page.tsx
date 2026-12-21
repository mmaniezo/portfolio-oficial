// O meta.ts já carrega a Outfit 400 e 700. O peso leve (300) é o do "VIBRANIUM" do logo e vai
// nos números grandes, o 600 nos rótulos. A JetBrains Mono é a do monitor serial e do código.
import '@fontsource/outfit/300.css'
import '@fontsource/outfit/600.css'
import '@fontsource-variable/jetbrains-mono'
import Abertura from './page/Abertura'
import Desafio from './page/Desafio'
import Fim from './page/Fim'
import Lacunas from './page/Lacunas'
import Placa from './page/Placa'
import Plataforma from './page/Plataforma'
import Prototipo from './page/Prototipo'
import Site from './page/Site'
import s from './Page.module.css'

/**
 * Página do Vibranium: "a vibração vira volt". Segue o caminho da energia, do passo no chão
 * até o número no monitor serial do ESP32 (a placa interativa roda a conta do Vibranium.ino),
 * depois o protótipo de papelão, o Vibranium BI e o site, com o que ficou só no README.
 * Alterna o amarelo, o claro e o escuro do site do produto e fecha no marrom do rodapé dele.
 */
export default function Page() {
  return (
    <main className={s.page}>
      <Abertura />
      <Desafio />
      <Placa />
      <Prototipo />
      <Plataforma />
      <Site />
      <Lacunas />
      <Fim />
    </main>
  )
}
