import {useTheme} from "@/context/useTheme.ts";
import {useNotification} from "@/context/useNotification.ts";
import {useTranslation} from "react-i18next";

export const MainPage = () => {
  const notify = useNotification();
  const {t} = useTranslation();
  const {theme} = useTheme();
  const {i18n} = useTranslation();
  const currentLanguage = i18n.resolvedLanguage?.split('-')[0] ?? 'uk';

  const toggleLanguage = () => {
    i18n.changeLanguage(currentLanguage === "uk" ? "ru" : "uk");
  }

  const newSnackBar = () => {
    notify.success(t("notifications.success"));
  }

  return (
      <div>
        <p style={{color: theme.colors.text}}>{t("app.home")}</p>
        <button onClick={newSnackBar}>{t("common.edit")}</button>
        <button onClick={toggleLanguage}>{t("common.save")}</button>
      </div>
  );
}