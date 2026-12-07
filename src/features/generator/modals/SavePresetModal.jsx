import { useState } from 'react';
import { Button, Field, Modal, TextInput } from '../../../components/ui/index.js';

export function SavePresetModal({ initialName, onSave, onClose }) {
  const [name, setName] = useState(initialName);
  const save = () => {
    const n = name.trim();
    if (!n) return;
    onSave(n);
    onClose();
  };

  return (
    <Modal
      title="Salvar como preset"
      description="Blocos, assunto e pré-header ficam disponíveis no menu de presets, para qualquer marca."
      width={480}
      closable={false}
      onClose={onClose}
      bodyStyle={{ padding: '16px 24px' }}
      footer={(
        <>
          <Button onClick={onClose}>Cancelar</Button>
          <Button variant="primary" onClick={save}>Salvar preset</Button>
        </>
      )}
    >
      <Field label="Nome do preset">
        <TextInput
          autoFocus
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') save(); }}
          placeholder="Ex.: Boletim semanal de preços"
        />
      </Field>
    </Modal>
  );
}
