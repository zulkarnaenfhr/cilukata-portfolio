import type { Lang } from '../../../data/cilukataData';

export interface LangToggleProps {
  lang: Lang;
  onChange: (lang: Lang) => void;
}

export function LangToggle({ lang, onChange }: LangToggleProps) {
  return (
    <div className="lang-toggle" role="group" aria-label="Language switcher">
      <button
        type="button"
        className={lang === 'en' ? 'active' : ''}
        onClick={() => onChange('en')}
        aria-pressed={lang === 'en'}
      >
        EN
      </button>
      <button
        type="button"
        className={lang === 'id' ? 'active' : ''}
        onClick={() => onChange('id')}
        aria-pressed={lang === 'id'}
      >
        ID
      </button>
    </div>
  );
}
