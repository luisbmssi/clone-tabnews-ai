import { Suspense } from "react";
import ConfettiEffect from "./components/ConfettiEffect";
import { getPublishedContentsCount } from "./lib/tabnews";
import styles from "./page.module.css";

const TABNEWS_URL = "https://www.tabnews.com.br";

export default function Home() {
  return (
    <main className={styles.main}>
      <ConfettiEffect />

      <span className={styles.badge}>🚧 Quebrada de propósito</span>

      <h1 className={styles.title}>
        Estamos neste exato momento reconstruindo o TabNews
      </h1>

      <p className={styles.description}>
        Um lugar na internet para quem trabalha com tecnologia e precisa
        consumir conteúdos com valor concreto.
      </p>

      <p className={styles.stats}>
        {/* Só o total espera a API; o resto da página é enviado na hora. */}
        <Suspense fallback="Carregando o total de conteúdos...">
          <PublishedContentsCount />
        </Suspense>
      </p>

      <a
        className={styles.link}
        href={TABNEWS_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        Acesse o TabNews oficial →
      </a>
    </main>
  );
}

async function PublishedContentsCount() {
  const publishedContentsCount = await getPublishedContentsCount();

  if (publishedContentsCount === null) {
    return "Não foi possível carregar o total de conteúdos agora.";
  }

  return (
    <>
      <strong>{publishedContentsCount.toLocaleString("pt-BR")}</strong>{" "}
      conteúdos publicados no TabNews
    </>
  );
}
