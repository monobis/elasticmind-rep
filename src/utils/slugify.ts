export function slugify(text: string): string {
  return text
    .toString() // Garante que é string
    .toLowerCase() // Converte para minúsculas
    .trim() // Remove espaços no início e fim
    .normalize("NFD") // Decompõe caracteres acentuados (ex: 'á' vira 'a' + '´')
    .replace(/[\u0300-\u036f]/g, "") // Remove os acentos resultantes da normalização
    .replace(/[^\w\s-]/g, "") // Remove caracteres especiais (símbolos)
    .replace(/[\s_-]+/g, "-") // Substitui espaços e underscores por um único hífen
    .replace(/^-+|-+$/g, ""); // Remove hífens extras no início ou no fim
}
