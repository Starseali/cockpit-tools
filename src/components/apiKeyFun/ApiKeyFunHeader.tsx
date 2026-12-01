import { KeyRound } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export function ApiKeyFunHeader() {
  const { t } = useTranslation();

  return (
    <header className="apikey-fun-header-brand">
      <div className="apikey-fun-brand-main">
        <KeyRound aria-hidden="true" className="apikey-fun-brand-icon" />
        <div className="apikey-fun-brand-text">
          <div className="apikey-fun-eyebrow-container">
            <span className="apikey-fun-eyebrow">{t('apiKeyFun.eyebrow')}</span>
          </div>
          <h1>{t('apiKeyFun.title')}</h1>
          <p>{t('apiKeyFun.description')}</p>
        </div>
      </div>
    </header>
  );
}
