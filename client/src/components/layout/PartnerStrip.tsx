import { useTranslation } from "react-i18next";
import { partnerLogos } from "@/config/assets";
import { partners } from "@/config/site";

export function PartnerStrip() {
  const { t } = useTranslation();

  return (
    <ul className="partner-strip" aria-label={t("partners.label")}>
      {partners.map((partner) => (
        <li key={partner.id}>
          <a href={partner.href} target="_blank" rel="noopener noreferrer">
            <img
              src={partnerLogos[partner.id]}
              alt={t("partners.link", { name: t(partner.labelKey) })}
              loading="lazy"
              decoding="async"
            />
          </a>
        </li>
      ))}
    </ul>
  );
}
