import { connection } from "next/server";

const TABNEWS_API_URL = "https://www.tabnews.com.br/api/v1";

// Retorna o total de conteúdos publicados no TabNews, ou null se a API falhar.
export async function getPublishedContentsCount() {
  // Garante que a busca aconteça a cada acesso, e não só uma vez no build.
  await connection();

  try {
    // Pede só 1 item: o total vem no header de paginação.
    // strategy=new é obrigatório: a estratégia padrão ("relevant") conta só um recorte.
    const response = await fetch(
      `${TABNEWS_API_URL}/contents?per_page=1&strategy=new`,
      { cache: "no-store" },
    );

    if (!response.ok) {
      return null;
    }

    const totalRows = Number(response.headers.get("x-pagination-total-rows"));
    return Number.isFinite(totalRows) ? totalRows : null;
  } catch {
    return null;
  }
}
