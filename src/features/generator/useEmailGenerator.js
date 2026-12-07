// Estado e ações do gerador: e-mail aberto, presets, biblioteca, rodapés por marca e backups.
import { useCallback, useEffect, useRef, useState } from 'react';
import { BRANDS, PRESETS, store } from '../../email/index.js';
import {
  EMPTY_DOC, clone, copyText, downloadFile, fillSite, fixBrandSpelling, fromSource, initialDoc,
  inst, meta, plain, stamp, uid, withBrand,
} from './doc.js';

function boot() {
  ['doc', 'presets', 'library', 'brands'].forEach((k) => {
    const v = store.get(k);
    if (v && JSON.stringify(v).includes('TrieX')) store.set(k, fixBrandSpelling(v));
  });
  const brands = store.get('brands') || {};
  const doc = initialDoc(store.get('doc'), brands);
  store.set('doc', doc);
  return { doc, brands, presets: store.get('presets') || {}, library: store.get('library') || {} };
}

export function useEmailGenerator() {
  const [init] = useState(boot);
  const [doc, setDocState] = useState(init.doc);
  const [presets, setPresets] = useState(init.presets);
  const [library, setLibrary] = useState(init.library);
  const [brands, setBrands] = useState(init.brands);
  const [selectedId, setSelectedId] = useState(null);
  const [dialog, setDialog] = useState(null);
  const [toastMsg, setToastMsg] = useState('');

  // Refs com o valor mais recente, para callbacks assíncronos (diálogos, leitura de arquivo).
  const latest = useRef({});
  latest.current = { doc, presets, library, brands, selectedId };

  // Persistência
  useEffect(() => { store.set('doc', doc); }, [doc]);
  useEffect(() => { store.set('presets', presets); }, [presets]);
  useEffect(() => { store.set('library', library); }, [library]);
  useEffect(() => { store.set('brands', brands); }, [brands]);

  // ---------- feedback ----------
  const toastTimer = useRef(null);
  const toast = useCallback((msg) => {
    setToastMsg(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastMsg(''), 2400);
  }, []);
  useEffect(() => () => clearTimeout(toastTimer.current), []);
  const dialogSeq = useRef(0);
  const ask = useCallback((d) => { dialogSeq.current += 1; setDialog({ ...d, id: dialogSeq.current }); }, []);
  const closeDialog = useCallback(() => setDialog(null), []);

  /** Pede confirmação antes de substituir um e-mail com blocos. */
  const guard = (message, fn) => {
    if (latest.current.doc.blocks.length) ask({ title: 'Substituir o e-mail aberto?', message, confirmLabel: 'Substituir', onConfirm: fn });
    else fn();
  };

  const updateDoc = useCallback((fn) => {
    setDocState((prev) => fillSite(fn(prev), latest.current.brands, prev && prev.brand));
  }, []);

  // ---------- blocos ----------
  const addBlock = (type) => {
    const b = inst({ type });
    const selId = latest.current.selectedId;
    updateDoc((d) => {
      const arr = [...d.blocks];
      const i = arr.findIndex((x) => x.id === selId);
      arr.splice(i === -1 ? arr.length : i + 1, 0, b);
      return { ...d, blocks: arr };
    });
    setSelectedId(b.id);
  };

  const moveBlock = (id, dir) => updateDoc((d) => {
    const i = d.blocks.findIndex((b) => b.id === id);
    const j = i + dir;
    if (i < 0 || j < 0 || j >= d.blocks.length) return d;
    const arr = [...d.blocks];
    [arr[i], arr[j]] = [arr[j], arr[i]];
    return { ...d, blocks: arr };
  });

  const duplicateBlock = (id) => {
    const nid = uid();
    updateDoc((d) => {
      const i = d.blocks.findIndex((b) => b.id === id);
      if (i < 0) return d;
      const arr = [...d.blocks];
      arr.splice(i + 1, 0, { ...d.blocks[i], id: nid, fields: clone(d.blocks[i].fields) });
      return { ...d, blocks: arr };
    });
    setSelectedId(nid);
  };

  const removeBlock = (id) => {
    updateDoc((d) => ({ ...d, blocks: d.blocks.filter((b) => b.id !== id) }));
    setSelectedId((cur) => (cur === id ? null : cur));
  };

  /** Move o bloco `id` para a posição `toIdx` (índice de inserção, 0..n). */
  const dropBlock = (id, toIdx) => updateDoc((d) => {
    const from = d.blocks.findIndex((b) => b.id === id);
    if (from < 0) return d;
    const to = from < toIdx ? toIdx - 1 : toIdx;
    const arr = [...d.blocks];
    const [m] = arr.splice(from, 1);
    arr.splice(to, 0, m);
    return { ...d, blocks: arr };
  });

  const updateField = (id, key, value) => updateDoc((d) => ({
    ...d,
    blocks: d.blocks.map((b) => (b.id === id ? { ...b, fields: { ...b.fields, [key]: value } } : b)),
  }));

  const updateItems = (id, key, fn) => updateDoc((d) => ({
    ...d,
    blocks: d.blocks.map((b) => {
      if (b.id !== id) return b;
      const arr = (Array.isArray(b.fields[key]) ? b.fields[key] : []).map((x) => ({ ...x }));
      return { ...b, fields: { ...b.fields, [key]: fn(arr) } };
    }),
  }));

  const setMeta = (key, value) => updateDoc((d) => ({ ...d, [key]: value }));
  const setBrand = (brand) => updateDoc((d) => ({ ...d, brand }));

  const clearAll = () => ask({
    title: 'Limpar o e-mail?',
    message: 'Todos os blocos serão removidos. O assunto e o pré-header voltam ao padrão.',
    confirmLabel: 'Limpar',
    onConfirm: () => { updateDoc((d) => ({ ...d, ...EMPTY_DOC })); setSelectedId(null); },
  });

  // ---------- presets ----------
  const loadPreset = (key) => {
    const src = PRESETS[key] || latest.current.presets[key];
    if (!src) return;
    guard('Carregar o preset "' + src.name + '" substitui os blocos, o assunto e o pré-header atuais.', () => {
      updateDoc((d) => fromSource(src, { presetKey: key, brand: d.brand }));
      setSelectedId(null);
    });
  };

  const savePreset = (name) => {
    const d = latest.current.doc;
    const now = Date.now();
    const key = 'c' + now.toString(36);
    setPresets((p) => ({ ...p, [key]: { name, ...meta(d), blocks: plain(d.blocks), createdAt: now, updatedAt: now } }));
    updateDoc((x) => ({ ...x, presetKey: key }));
    toast('Preset "' + name + '" salvo');
  };

  const updatePreset = () => {
    const d = latest.current.doc;
    const p = latest.current.presets[d.presetKey];
    if (!p) return;
    ask({
      title: 'Atualizar preset',
      message: 'Substituir o conteúdo de "' + p.name + '" pelo e-mail aberto?',
      confirmLabel: 'Atualizar',
      onConfirm: () => {
        setPresets((all) => ({ ...all, [d.presetKey]: { ...p, ...meta(d), blocks: plain(d.blocks), updatedAt: Date.now() } }));
        toast('Preset atualizado');
      },
    });
  };

  const renamePreset = (key) => {
    const p = latest.current.presets[key];
    ask({
      title: 'Renomear preset', input: p.name, confirmLabel: 'Salvar',
      onConfirm: (v) => { if (v && v.trim()) setPresets((all) => ({ ...all, [key]: { ...p, name: v.trim(), updatedAt: Date.now() } })); },
    });
  };

  const deletePreset = (key) => {
    const p = latest.current.presets[key];
    ask({
      title: 'Excluir preset',
      message: 'Excluir "' + p.name + '"? Esta ação não pode ser desfeita.',
      confirmLabel: 'Excluir',
      onConfirm: () => {
        setPresets((all) => { const m = { ...all }; delete m[key]; return m; });
        if (latest.current.doc.presetKey === key) updateDoc((x) => ({ ...x, presetKey: '' }));
      },
    });
  };

  // ---------- biblioteca ----------
  const saveNewToLibrary = () => {
    const d = latest.current.doc;
    ask({
      title: 'Salvar na biblioteca',
      message: 'Nome para identificar este e-mail.',
      input: withBrand(d.subject || 'E-mail sem título', d.brand),
      confirmLabel: 'Salvar',
      onConfirm: (name) => {
        if (!name || !name.trim()) return;
        const cur = latest.current.doc;
        const now = Date.now();
        const id = 'e' + now.toString(36) + Math.random().toString(36).slice(2, 5);
        setLibrary((l) => ({ ...l, [id]: { id, name: name.trim(), brand: cur.brand, ...meta(cur), blocks: plain(cur.blocks), createdAt: now, updatedAt: now } }));
        updateDoc((x) => ({ ...x, libraryId: id }));
        toast('E-mail salvo na biblioteca');
      },
    });
  };

  const saveEmail = () => {
    const d = latest.current.doc;
    const item = d.libraryId && latest.current.library[d.libraryId];
    if (!item) { saveNewToLibrary(); return; }
    setLibrary((l) => ({ ...l, [item.id]: { ...item, brand: d.brand, ...meta(d), blocks: plain(d.blocks), updatedAt: Date.now() } }));
    toast('Alterações salvas em "' + item.name + '"');
  };

  const itemDoc = (item) => ({ brand: item.brand || 'grupo', ...meta(item), blocks: item.blocks });

  const openLibraryItem = (it, onDone) => guard('Abrir "' + it.name + '" substitui o e-mail aberto. Alterações não salvas serão perdidas.', () => {
    const idoc = itemDoc(it);
    updateDoc(() => fromSource(idoc, { libraryId: it.id, brand: idoc.brand }));
    setSelectedId(null);
    if (onDone) onDone();
  });

  const renameLibraryItem = (it) => ask({
    title: 'Renomear e-mail', input: it.name, confirmLabel: 'Salvar',
    onConfirm: (v) => { if (v && v.trim()) setLibrary((l) => ({ ...l, [it.id]: { ...it, name: v.trim() } })); },
  });

  const deleteLibraryItem = (it) => ask({
    title: 'Excluir e-mail',
    message: 'Excluir "' + it.name + '" da biblioteca? Esta ação não pode ser desfeita.',
    confirmLabel: 'Excluir',
    onConfirm: () => {
      setLibrary((l) => { const m = { ...l }; delete m[it.id]; return m; });
      if (latest.current.doc.libraryId === it.id) updateDoc((x) => ({ ...x, libraryId: null }));
    },
  });

  // ---------- rodapé por marca ----------
  const setBrandSetting = (key, value) => {
    const brand = latest.current.doc.brand;
    setBrands((cur) => ({ ...cur, [brand]: { ...(cur[brand] || {}), [key]: value } }));
  };

  const resetBrand = () => {
    const brand = latest.current.doc.brand;
    ask({
      title: 'Restaurar padrão',
      message: 'Os dados de ' + BRANDS[brand].name + ' voltam aos valores padrão do gerador.',
      confirmLabel: 'Restaurar',
      onConfirm: () => setBrands((cur) => { const m = { ...cur }; delete m[brand]; return m; }),
    });
  };

  // ---------- backup ----------
  const exportBackup = (kind) => {
    const src = kind === 'presets' ? latest.current.presets : latest.current.library;
    const items = Object.keys(src).map((k) => ({ key: k, ...src[k] }));
    if (!items.length) { toast(kind === 'presets' ? 'Nenhum preset para exportar' : 'Biblioteca vazia'); return; }
    const payload = { app: 'triex-email-builder', type: kind, version: 1, exportedAt: new Date().toISOString(), count: items.length, items };
    downloadFile('triex-' + (kind === 'presets' ? 'presets' : 'biblioteca') + '-' + stamp() + '.json', JSON.stringify(payload, null, 2), 'application/json;charset=utf-8');
  };

  const importBackup = (kind, file) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      let items;
      try { const data = JSON.parse(ev.target.result); items = Array.isArray(data) ? data : data.items; } catch (err) { items = null; }
      if (!Array.isArray(items)) {
        ask({ title: 'Arquivo inválido', message: 'O arquivo não é um backup do gerador de e-mail.', confirmLabel: 'Entendi', cancelLabel: 'Fechar' });
        return;
      }
      const valid = items.filter((it) => it && it.name && Array.isArray(it.blocks));
      const skipped = items.length - valid.length;
      const cur = kind === 'presets' ? latest.current.presets : latest.current.library;
      const apply = (mode) => {
        const base = mode === 'replace' ? {} : { ...cur };
        valid.forEach((it) => {
          let id = it.key || it.id;
          if (!id || base[id]) id = (kind === 'presets' ? 'c' : 'e') + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
          const rec = { name: String(it.name).trim(), ...meta(it), blocks: plain(it.blocks), createdAt: it.createdAt || Date.now(), updatedAt: it.updatedAt || Date.now() };
          if (kind === 'library') { rec.id = id; rec.brand = it.brand || 'grupo'; }
          base[id] = rec;
        });
        if (kind === 'presets') setPresets(base); else setLibrary(base);
        toast(valid.length + ' item(ns) importado(s)' + (skipped ? ', ' + skipped + ' ignorado(s)' : ''));
      };
      const n = Object.keys(cur).length;
      if (!n) { apply('merge'); return; }
      ask({
        title: 'Importar backup',
        message: valid.length + ' item(ns) no arquivo e ' + n + ' já salvo(s) neste navegador.\nAdicionar aos existentes ou substituir tudo?',
        confirmLabel: 'Adicionar', onConfirm: () => apply('merge'),
        altLabel: 'Substituir', onAlt: () => apply('replace'),
      });
    };
    reader.readAsText(file);
  };

  const copy = async (text) => {
    toast((await copyText(text)) ? 'HTML copiado' : 'Não foi possível copiar. Use Baixar arquivo .html');
  };

  const selected = doc.blocks.find((b) => b.id === selectedId) || null;

  return {
    doc, presets, library, brands, selected, selectedId, setSelectedId,
    dialog, closeDialog, ask, toastMsg, toast, copy,
    setMeta, setBrand, clearAll,
    addBlock, moveBlock, duplicateBlock, removeBlock, dropBlock, updateField, updateItems,
    loadPreset, savePreset, updatePreset, renamePreset, deletePreset,
    saveEmail, saveNewToLibrary, itemDoc, openLibraryItem, renameLibraryItem, deleteLibraryItem,
    setBrandSetting, resetBrand, exportBackup, importBackup,
  };
}
