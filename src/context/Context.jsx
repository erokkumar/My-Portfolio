import React, {useState} from 'react';
import MensajeIngles from './../language/en.json';
import MensajeEspañol from './../language/es.json';
import {IntlProvider} from 'react-intl';

const langContext = React.createContext();

const mensajesPorIdioma = {
    'en-US': MensajeIngles,
    'es-ES': MensajeEspañol,
};

const LangProvider = ({children}) => {
    // Default to English when nothing (or an unknown value) is saved.
    const lang = localStorage.getItem('lang');
    const localeInicial = mensajesPorIdioma[lang] ? lang : 'en-US';

    const [mensaje, setMensaje] = useState(mensajesPorIdioma[localeInicial]);
    const [locale, setLocale] = useState(localeInicial);

    const selectLanguage = (language) => {
        const idioma = mensajesPorIdioma[language] ? language : 'en-US';
        setMensaje(mensajesPorIdioma[idioma]);
        setLocale(idioma);
        localStorage.setItem('lang', idioma);
    };

    return (
        <langContext.Provider value={{selectLanguage: selectLanguage}}>
            <IntlProvider locale={locale} messages={mensaje}>
                {children}
            </IntlProvider>
        </langContext.Provider>
    );
};

export {LangProvider, langContext};
