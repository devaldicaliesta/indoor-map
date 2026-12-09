import { useEffect, useState } from 'react';
import { AdminTourButton } from '../../app/tour';
import { useEditorStore } from './store/editor-store';
import { EDITOR_TOUR, isEditorBusy } from './tour';

/**
 * Tur otomatis hanya bila editor dibuka tanpa gambar yang sedang dikerjakan. Sekali pengguna mulai
 * menggambar atau memilih fitur, tur menunggu tombol agar tidak muncul di tengah pekerjaan.
 */
export function EditorTourButton({ ready }: { ready: boolean }) {
  const busy = useEditorStore(isEditorBusy);
  const [interrupted, setInterrupted] = useState(false);
  useEffect(() => {
    if (busy) setInterrupted(true);
  }, [busy]);
  return <AdminTourButton tour={EDITOR_TOUR} autoStart={ready && !busy && !interrupted} />;
}
