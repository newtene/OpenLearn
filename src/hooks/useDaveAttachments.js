import { useCallback, useRef, useState } from 'react';
import { getSavedDaveApiKey, uploadDaveFile } from '@/utils/daveChat';

export function useDaveAttachments({ apiKey, setErrorMsg } = {}) {
  const [attachments, setAttachments] = useState([]);
  const cancelledIdsRef = useRef(new Set());

  const handleAttachFiles = useCallback(
    async (files) => {
      const activeKey = (apiKey || getSavedDaveApiKey()).trim();
      if (!activeKey) {
        setErrorMsg?.('Add your Gemini API key first to attach files.');
        return;
      }
      const list = Array.from(files || []).filter(Boolean);
      if (list.length === 0) return;

      setErrorMsg?.('');
      const pending = list.map((file) => {
        const localId = `att_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
        return {
          localId,
          uri: '',
          name: file.name || 'attachment',
          mimeType: file.type || 'application/octet-stream',
          size: file.size || 0,
          file,
          uploading: true,
        };
      });

      setAttachments((prev) => [...prev, ...pending]);

      await Promise.all(
        pending.map(async (item) => {
          try {
            const uploaded = await uploadDaveFile(item.file, activeKey);
            if (cancelledIdsRef.current.has(item.localId)) {
              cancelledIdsRef.current.delete(item.localId);
              return;
            }
            setAttachments((prev) =>
              prev.map((a) =>
                a.localId === item.localId
                  ? { ...uploaded, localId: item.localId, uploading: false }
                  : a
              )
            );
          } catch (err) {
            cancelledIdsRef.current.delete(item.localId);
            setAttachments((prev) => prev.filter((a) => a.localId !== item.localId));
            setErrorMsg?.(err?.message || `Failed to upload ${item.name}.`);
          }
        })
      );
    },
    [apiKey, setErrorMsg]
  );

  const handleRemoveAttachment = useCallback((idOrUri) => {
    if (!idOrUri) return;
    cancelledIdsRef.current.add(idOrUri);
    setAttachments((prev) =>
      prev.filter((a) => a.localId !== idOrUri && a.uri !== idOrUri)
    );
  }, []);

  const isUploading = attachments.some((a) => a.uploading);

  return {
    attachments,
    setAttachments,
    isUploading,
    handleAttachFiles,
    handleRemoveAttachment,
  };
}
