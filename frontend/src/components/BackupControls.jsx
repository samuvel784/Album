import React, { useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { exportBackup, importBackup } from '../storage/store';
import { Icon } from './ui';

/**
 * Encrypted backup & restore for local data (prefs + favorites).
 * Uses AES-GCM with a passphrase-derived key (see storage/crypto.js).
 */
export default function BackupControls() {
  const fileRef = useRef(null);
  const [busy, setBusy] = useState(false);

  const doExport = async () => {
    const pass = window.prompt('Choose a passphrase to encrypt your backup:');
    if (!pass) return;
    try {
      setBusy(true);
      const payload = await exportBackup(pass);
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `memories-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      toast.success('Encrypted backup downloaded');
    } catch {
      toast.error('Could not create backup');
    } finally {
      setBusy(false);
    }
  };

  const onFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const pass = window.prompt('Enter the passphrase for this backup:');
    if (!pass) return;
    try {
      setBusy(true);
      const payload = JSON.parse(await file.text());
      await importBackup(payload, pass);
      toast.success('Backup restored — reloading');
      setTimeout(() => window.location.reload(), 900);
    } catch {
      toast.error('Wrong passphrase or invalid file');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="card" style={{ padding: '1.2rem 1.4rem', display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
      <div style={{ flex: 1, minWidth: 220 }}>
        <p style={{ fontWeight: 600, fontSize: 'var(--fs-sm)', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          <Icon name="download" size={16} /> Encrypted backup
        </p>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', lineHeight: 1.5 }}>
          Export your saved students and preferences as a passphrase-encrypted file, or restore one.
        </p>
      </div>
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        <button className="btn btn-soft btn-sm" onClick={doExport} disabled={busy}>
          <Icon name="download" size={14} /> Export
        </button>
        <button className="btn btn-ghost btn-sm" onClick={() => fileRef.current?.click()} disabled={busy}>
          <Icon name="upload" size={14} /> Restore
        </button>
        <input ref={fileRef} type="file" accept="application/json,.json" onChange={onFile} style={{ display: 'none' }} />
      </div>
    </div>
  );
}
