import { useCallback, useEffect, useState } from 'react'

/** O navegador sabe falar? Sem síntese de voz, o botão some e fica só o texto. */
const SUPORTA =
  typeof window !== 'undefined' &&
  'speechSynthesis' in window &&
  typeof window.SpeechSynthesisUtterance === 'function'

/** Voz em português do Brasil, se houver; senão qualquer português. */
function vozPtBr(): SpeechSynthesisVoice | undefined {
  const vozes = window.speechSynthesis.getVoices()
  const lang = (v: SpeechSynthesisVoice) => v.lang.replace('_', '-').toLowerCase()
  return vozes.find((v) => lang(v) === 'pt-br') ?? vozes.find((v) => lang(v).startsWith('pt'))
}

/**
 * Lê um texto em voz alta com a Web Speech API, como o app faz com o expo-speech.
 * Para sozinho ao desmontar, para a voz não seguir falando em outra página.
 */
export function useFala() {
  const [falando, setFalando] = useState(false)

  const parar = useCallback(() => {
    if (!SUPORTA) return
    window.speechSynthesis.cancel()
    setFalando(false)
  }, [])

  const falar = useCallback((texto: string) => {
    if (!SUPORTA) return
    const synth = window.speechSynthesis
    synth.cancel()
    const fala = new SpeechSynthesisUtterance(texto)
    fala.lang = 'pt-BR'
    fala.rate = 0.95
    const voz = vozPtBr()
    if (voz) fala.voice = voz
    // Só a fala atual mexe no estado: o cancel() de uma fala antiga não apaga o "Parar".
    const fim = () => setFalando((agora) => (synth.speaking || synth.pending ? agora : false))
    fala.onend = fim
    fala.onerror = fim
    setFalando(true)
    synth.speak(fala)
  }, [])

  // Algumas vozes chegam depois do primeiro getVoices(); pedir a lista já faz o Chrome carregar.
  useEffect(() => {
    if (!SUPORTA) return
    window.speechSynthesis.getVoices()
    return () => window.speechSynthesis.cancel()
  }, [])

  return { suporta: SUPORTA, falando, falar, parar }
}
