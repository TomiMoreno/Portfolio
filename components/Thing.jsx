import { useTranslations } from "next-intl";
import styles from "../styles/components/Thing.module.css";

export default function Thing({ title, type, year, href, cover, code, description, eager }) {
  const t = useTranslations("things");
  return (
    <li className={styles.thing}>
      <img
        className={styles.cover}
        src={cover}
        alt=""
        width={800}
        height={500}
        loading={eager ? "eager" : "lazy"}
      />
      <div className={styles.content}>
        <p className={styles.meta}>
          {t(`type.${type}`)} · {year}
        </p>
        <h2 className={styles.title}>
          <a href={href} className={styles.link}>
            {title}
          </a>
        </h2>
        <p className={styles.description}>{description}</p>
        {code && (
          <a href={code} className={styles.code} aria-label={`${t("code")}: ${title}`}>
            {t("code")}
          </a>
        )}
      </div>
    </li>
  );
}
