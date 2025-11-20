import { useEffect, useState } from 'react';
import { moon, sun } from '../utils';
import './navbar.css';
import { useTranslation } from 'react-i18next';
import i18n from '../utils/i18n';

const Navbar = () => {
    const toggleLanguage = () => {
        const newLang = i18n.language === "ru" ? "en" : "ru";
        i18n.changeLanguage(newLang);
        localStorage.setItem("lang", newLang);
    };
    const { t } = useTranslation();
    const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
    const [lang, setLang] = useState(i18n.language || "ru");

    useEffect(() => {
        document.body.className = theme;
        localStorage.setItem("theme", theme);
    }, [theme]);

    const toggleLang = () => {
        const newLang = lang === "ru" ? "en" : "ru";
        i18n.changeLanguage(newLang);
        setLang(newLang);
    };

    return (
        <div className="navbar">
            <nav className="navbar__nav">
                <div className="navbar__box1">
                    <button onClick={toggleLanguage}>
                        {i18n.language === "ru" ? "EN" : "RU"}
                    </button>

                    <button onClick={() => setTheme(theme === 'light' ? 'dark' : "light")}>
                        <img
                            className="navbar__moon"
                            src={theme === 'light' ? moon : sun}
                            alt=""
                        />
                    </button>
                </div>
                <div className="container">
                    <div className="navbar__box2">
                        <h2 className="navbar__title">{t("navbar__title")}</h2>
                        <ul className="navbar__menu">
                            <li className="navbar__links"><a href="#aboutme">{t("navbar__aboutme")}</a></li>
                            <li className="navbar__links"><a href="#me">{t("navbar__me")}</a></li>
                            <li className="navbar__links"><a href="#works">{t("navbar__works")}</a></li>
                        </ul>
                    </div>
                </div>
            </nav>
        </div>
    );
};

export default Navbar;
