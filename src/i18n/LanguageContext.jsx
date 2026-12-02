import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import TA, { PATTERNS } from './ta';

const LanguageContext = createContext(null);
const KEY = 'vaigai-lang';
const read = () => { try { return localStorage.getItem(KEY) === 'ta' ? 'ta' : 'en'; } catch { return 'en'; } };
const has = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);

/**
 * Text is translated by looking up the English wording in the Tamil dictionary (src/i18n/ta.js).
 * Anything that has no Tamil entry (for example a product the owner adds later) simply stays in English.
 * Placeholders such as {n} are filled from the second argument.
 */
export function LanguageProvider({ children }) {
    const [lang, setLangState] = useState(read);
    useEffect(() => { document.documentElement.lang = lang; }, [lang]);
    const setLang = useCallback((next) => {
        setLangState(next);
        try { localStorage.setItem(KEY, next); } catch { /* storage unavailable */ }
    }, []);
    const t = useCallback((text, vars) => {
        if (typeof text !== 'string') return text;
        let out = text;
        if (lang === 'ta') {
            if (has(TA, text)) out = TA[text];
            else {
                const hit = PATTERNS.find(([rx]) => rx.test(text));
                if (hit) { const m = text.match(hit[0]); out = hit[1].replace(/\$(\d)/g, (_, i) => (has(TA, m[i]) ? TA[m[i]] : m[i])); }
            }
        }
        if (vars) out = out.replace(/\{(\w+)\}/g, (m, k) => (has(vars, k) ? String(vars[k]) : m));
        return out;
    }, [lang]);
    const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);
    return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export const useLang = () => useContext(LanguageContext);