import { BRANDS, BRAND_FIELDS, settingsFor } from '../../../email/index.js';
import { Button, Checkbox, Field, Modal, TextInput } from '../../../components/ui/index.js';

export function BrandFooterModal({ g, onClose }) {
  const { doc, brands } = g;
  const brandName = (BRANDS[doc.brand] || BRANDS.grupo).name;
  const bs = settingsFor(doc.brand, brands[doc.brand]);

  return (
    <Modal
      title={'Editar rodapé: ' + brandName}
      description="Textos do rodapé de todos os e-mails desta marca. As alterações aparecem na pré-visualização e ficam salvas neste navegador. Logos, site, telefone, e-mail, endereço, redes sociais e os links de preferências e privacidade são fixos por marca. O descadastro sai como [URL_DESCADASTRO], para a plataforma de envio trocar pelo link de cada destinatário."
      width={720}
      maxHeight="88vh"
      onClose={onClose}
      footerSplit
      footer={(
        <>
          <Button onClick={g.resetBrand}>Restaurar padrão</Button>
          <Button variant="primary" onClick={onClose}>Concluir</Button>
        </>
      )}
    >
      <div className="gen-brand">
        {BRAND_FIELDS.map((sec) => (
          <div key={sec.title} className="gen-brand__sec">
            <h3 className="gen-brand__title">{sec.title}</h3>
            <div className="gen-brand__fields">
              {sec.fields.map((f) => (f.type === 'toggle' ? (
                <div key={f.key} className="ui-field">
                  <Checkbox label={f.label} checked={!!bs[f.key]} onChange={(e) => g.setBrandSetting(f.key, e.target.checked)} />
                  {f.help && <span className="ui-field__help">{f.help}</span>}
                </div>
              ) : (
                <Field key={f.key} label={f.label} help={f.help}>
                  <TextInput value={bs[f.key] == null ? '' : String(bs[f.key])} onChange={(e) => g.setBrandSetting(f.key, e.target.value)} />
                </Field>
              )))}
            </div>
          </div>
        ))}
      </div>
    </Modal>
  );
}
