import { getUser } from "@/features/auth/services/auth";
import { useLanguage } from "@/context/LanguageContext";
import { Link } from "react-router-dom";
export function TopBar() {
  const { language, setLanguage, t } = useLanguage();
  const isLoggedIn = getUser();
  
  return (
    <div className="min-h-10 bg-brand text-[13px] text-brand-foreground">
      <div className="mx-auto flex min-h-10 w-full max-w-7xl items-center justify-between gap-4 px-4">
        <p className="hidden whitespace-nowrap md:block">{t.topbar.welcome}</p>
        {!isLoggedIn && (
          <p className="flex-1 text-center md:flex-none">
            <span>{t.topbar.promo}</span>{" "}
            <Link
              to="/signup"
              type="button"
              className="btn-link cursor-pointer"
            >
              {t.topbar.signUp}
            </Link>
          </p>
        )}

        <div
          className="flex shrink-0 items-center gap-1.5"
          role="group"
          aria-label="Language"
        >
          <button
            type="button"
            className={`btn-lang ${language === "en" ? "is-active" : ""}`}
            onClick={() => setLanguage("en")}
          >
            {t.topbar.langEn}
          </button>
          <span className="text-muted-foreground" aria-hidden="true">
            |
          </span>
          <button
            type="button"
            className={`btn-lang ${language === "ar" ? "is-active" : ""}`}
            onClick={() => setLanguage("ar")}
          >
            {t.topbar.langAr}
          </button>
        </div>
      </div>
    </div>
  );
}
