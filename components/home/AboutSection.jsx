"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";

export default function AboutSection() {
  const { t } = useLanguage();
  return (
    <>
      <section className="about wrap" id="fondation">
        <div className="fixed-photo" aria-hidden="true">
          <div className="fixed-photo__img" />
        </div>
        <div className="about-grid context-panel">
          <div className="about-text">
            <span className="eyebrow">{t("Qui sommes-nous ?")}</span>
            <h2 className="section-heading">
              {t("Une fondation engagée pour la jeunesse togolaise.")}
            </h2>
            <p>
              {t("La Fondation Sheyi Emmanuel Adebayor promeut")}{" "}
              <strong>{t("l’éducation, la santé et l’entrepreneuriat des jeunes au Togo.")}</strong>{" "}
              {t(
                "La Fondation s’appuie sur l’engagement de son président et porte la vision d’une jeunesse en bonne santé, entreprenante et actrice du développement.",
              )}
            </p>
            <p>
              {t(
                "De 2024 à 2028, la Fondation concentre son action sur les jeunes de 15 à 35 ans autour de trois secteurs : la santé, l’éducation et le sport, l’entrepreneuriat. À l’horizon 2028, elle veut améliorer durablement leurs conditions de vie grâce à des approches innovantes et contribuer aux objectifs de développement du Togo.",
              )}
            </p>
            <a className="about-link" href="#engagements">
              {t("Découvrir notre vision")}{" "}
              <span className="arrow">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 17 17 7M8 7h9v9" />
                </svg>
              </span>
            </a>
          </div>
          <div className="context-facts" aria-label="Repères sur l’engagement de la Fondation">
            <div className="context-fact">
              <strong>2024–2028</strong>
              <span>{t("Cinq années d’engagement")}</span>
            </div>
            <div className="context-fact">
              <strong>{t("15–35 ans")}</strong>
              <span>{t("Tranche d’âge au cœur des actions de SEA Foundation.")}</span>
            </div>
            <div className="context-fact">
              <strong>03</strong>
              <span>{t("Santé · éducation et sport · entrepreneuriat")}</span>
            </div>
            <div className="context-fact">
              <strong>2028</strong>
              <span>{t("Horizon de notre vision pour la jeunesse")}</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
