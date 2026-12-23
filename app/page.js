import ConfettiEffect from "./components/ConfettiEffect";
import { getPublishedContentsCount } from "./lib/tabnews";
import styles from "./page.module.css";

const TABNEWS_URL = "https://www.tabnews.com.br";

export default async function Home() {
  const publishedContentsCount = await getPublishedContentsCount();

  return (
    <main className={styles.main}>
      <ConfettiEffect />

      <span className={styles.badge}>🚧 Em construção</span>

      <h1 className={styles.title}>
        Estamos neste exato momento reconstruindo o TabNews
      </h1>

      <p className={styles.description}>
        Um lugar na internet para quem trabalha com tecnologia e precisa
        consumir conteúdos com valor concreto.
      </p>

      <p className={styles.stats}>
        {publishedContentsCount === null ? (
          "Não foi possível carregar o total de conteúdos agora."
        ) : (
          <>
            <strong>
              {publishedContentsCount.toLocaleString("pt-BR")}
            </strong>{" "}
            conteúdos publicados no TabNews
          </>
        )}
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
