import { Button, Tabs } from '../../components/ui/index.js';

const LOGO = 'https://triexenergia-public.s3.sa-east-1.amazonaws.com/imagens/logo-grupo-triex2.png';
const VIEWS = [{ value: 'desktop', label: 'Desktop' }, { value: 'mobile', label: 'Celular' }];

export function AppHeader({ view, onView, inLibrary, libCount, onSave, onLibrary, onClear, onExport }) {
  return (
    <header className="gen-header">
      <div className="gen-header__brand">
        <img className="gen-header__logo" src={LOGO} alt="Grupo Triex" />
        <div className="gen-header__sep" />
        <h1 className="gen-header__title">Gerador de e-mail</h1>
      </div>
      <div className="gen-header__spacer" />
      <Tabs label="Pré-visualização" items={VIEWS} value={view} onChange={onView} />
      <div className="gen-header__actions">
        <Button size="compact" onClick={onSave}>{inLibrary ? 'Salvar alterações' : 'Salvar e-mail'}</Button>
        <Button size="compact" onClick={onLibrary}>
          <span>Biblioteca</span>
          {libCount > 0 && <span className="ui-btn__count">{libCount}</span>}
        </Button>
        <Button size="compact" onClick={onClear}>Limpar</Button>
        <Button size="compact" variant="primary" onClick={onExport}>Exportar HTML</Button>
      </div>
    </header>
  );
}
