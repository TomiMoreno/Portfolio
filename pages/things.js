import { useLocale, useTranslations } from "next-intl";
import Head from "next/head";
import Navbar from "../components/Navbar";
import Thing from "../components/Thing";
import { getThings } from "../services/thingsService";
import styles from "../styles/Things.module.css";

const SITE = "https://things.tomimoreno.com";

export default function Things({ things }) {
  const t = useTranslations("things");
  const locale = useLocale();
  const url = locale === "en" ? SITE : `${SITE}/${locale}`;
  return (
    <>
      <Head>
        <title>Things | Tomás Canosa Moreno</title>
        <meta name="theme-color" content="#000000" />
        <meta name="description" content={t("description")} />
        <meta property="og:title" content="Things | Tomás Canosa Moreno" />
        <meta property="og:description" content={t("description")} />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="website" />
        {things[0] && <meta property="og:image" content={things[0].cover} />}
        <link rel="icon" href="/favicon.ico" />
        <link rel="canonical" href={url} />
        <link rel="alternate" hrefLang="en" href={SITE} />
        <link rel="alternate" hrefLang="es" href={`${SITE}/es`} />
      </Head>
      <Navbar />
      <main className={styles.things}>
        <h1 className={styles.title}>Things</h1>
        <p className={styles.description}>{t("description")}</p>
        <ul className={styles.list}>
          {things.map((thing, index) => (
            <Thing key={thing.id} {...thing} eager={index < 3} />
          ))}
        </ul>
      </main>
    </>
  );
}

export async function getStaticProps({ locale }) {
  return {
    props: {
      messages: (await import(`../locales/${locale}.json`)).default,
      things: await getThings(locale),
    },
    revalidate: 300,
  };
}
