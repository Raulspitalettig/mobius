/** Aparelho com pouca CPU ou memória: menos efeitos simultâneos, mesma página. */
export const aparelhoModesto = () =>
  navigator.hardwareConcurrency <= 2 || ((navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8) <= 4;
