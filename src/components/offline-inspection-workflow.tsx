'use client';

import { FormEvent, useCallback, useEffect, useState } from 'react';
import { releaseCameraStream, requestCameraAccess } from '../lib/device/camera';
import { requestCurrentPosition } from '../lib/device/geolocation';
import {
  MAX_STORED_INSPECTIONS,
  purgeLocalInspections,
  readInspectionStorage,
  StoredRecord,
  validateInspectionSecurity,
  validateInspectionTitle,
  writeSecureInspections
} from '../lib/security';

type LocalInspection = StoredRecord;

/**
 * Flujo sintético y verificable para registrar inspecciones cuando no hay red.
 * Incorpora controles de seguridad: validación de esquema, límites cuantitativos,
 * sanitización anti-XSS y cuotas de almacenamiento seguro.
 */
export default function OfflineInspectionWorkflow() {
  const [records, setRecords] = useState<LocalInspection[]>([]);
  const [title, setTitle] = useState('');
  const [status, setStatus] = useState<LocalInspection['status']>('ok');
  const [isOnline, setIsOnline] = useState(true);
  const [message, setMessage] = useState('');
  const [securityError, setSecurityError] = useState('');
  const [locationMessage, setLocationMessage] = useState('Ubicación no solicitada.');
  const [cameraMessage, setCameraMessage] = useState('Cámara no solicitada.');
  const [showCameraFallback, setShowCameraFallback] = useState(false);

  const loadRecords = useCallback(() => {
    const result = readInspectionStorage();
    if (!result.success) {
      setSecurityError(result.error);
      return null;
    }
    setRecords(result.records);
    return result.records;
  }, []);

  useEffect(() => {
    loadRecords();
    const updateConnection = () => setIsOnline(navigator.onLine);
    updateConnection();
    window.addEventListener('online', updateConnection);
    window.addEventListener('offline', updateConnection);
    return () => {
      window.removeEventListener('online', updateConnection);
      window.removeEventListener('offline', updateConnection);
    };
  }, [loadRecords]);

  const saveRecords = (nextRecords: LocalInspection[]) => {
    if (nextRecords.length > MAX_STORED_INSPECTIONS) {
      setSecurityError('Se alcanzó el máximo de inspecciones locales permitido.');
      return false;
    }
    const result = writeSecureInspections(nextRecords);
    if (!result.success) {
      setSecurityError(result.error ?? 'No fue posible guardar los registros locales.');
      return false;
    }
    setRecords(nextRecords);
    return true;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage('');
    setSecurityError('');

    // Validación y sanitización estricta de seguridad
    const titleCheck = validateInspectionTitle(title);
    if (!titleCheck.valid) {
      setSecurityError(titleCheck.error ?? 'Título inválido.');
      return;
    }

    const payload = {
      title: titleCheck.sanitized,
      status,
      syncStatus: navigator.onLine ? 'synced' : 'pending',
      createdAt: new Date().toISOString()
    };

    const validation = validateInspectionSecurity(payload);
    if (!validation.valid || !validation.sanitized) {
      setSecurityError(validation.errors.join(' '));
      return;
    }

    const currentRecords = loadRecords();
    if (!currentRecords) return;
    const record: LocalInspection = validation.sanitized;
    if (!saveRecords([...currentRecords, record])) return;
    setTitle('');
    setMessage(
      record.syncStatus === 'pending'
        ? 'Inspección guardada localmente y pendiente de sincronización.'
        : 'Inspección sincronizada correctamente en este navegador.'
    );
  };

  const synchronizePending = () => {
    setMessage('');
    setSecurityError('');
    if (!navigator.onLine) {
      setMessage('La sincronización requiere conexión. Restablece la conexión y vuelve a intentar.');
      return;
    }

    const currentRecords = loadRecords();
    if (!currentRecords) return;
    const pendingCount = currentRecords.filter((record) => record.syncStatus === 'pending').length;
    if (pendingCount === 0) {
      setMessage('No hay inspecciones pendientes de sincronización.');
      return;
    }

    const nextRecords = currentRecords.map((record) =>
      record.syncStatus === 'pending' ? { ...record, syncStatus: 'synced' as const } : record
    );
    if (!saveRecords(nextRecords)) {
      setMessage('No fue posible actualizar los registros locales.');
      return;
    }
    setMessage(
      `Sincronización completada: ${pendingCount} ${pendingCount === 1 ? 'inspección actualizada' : 'inspecciones actualizadas'} en este navegador sin duplicados.`
    );
  };

  const requestLocation = async () => {
    const result = await requestCurrentPosition({ timeout: 1000, maximumAge: 0 });
    if (result.fallbackTriggered) {
      setLocationMessage('Ubicación sintética UTT activa por falta de permiso o disponibilidad.');
      return;
    }
    setLocationMessage('Ubicación actual capturada bajo solicitud explícita.');
  };

  const requestCamera = async () => {
    const result = await requestCameraAccess();
    if (result.fallbackTriggered) {
      setShowCameraFallback(true);
      setCameraMessage('Fallback de cámara activo: adjunta un archivo sintético para continuar.');
      return;
    }
    releaseCameraStream(result.stream);
    setShowCameraFallback(false);
    setCameraMessage('Cámara disponible; el stream se liberó después de la comprobación.');
  };

  const handlePurge = () => {
    setMessage('');
    if (!purgeLocalInspections()) {
      setSecurityError('No fue posible eliminar los registros locales.');
      return;
    }
    setSecurityError('');
    setRecords([]);
    setMessage('Registros locales eliminados conforme al derecho de supresión (LGPDPPSO).');
  };

  const pendingCount = records.filter((record) => record.syncStatus === 'pending').length;
  const syncedCount = records.filter((record) => record.syncStatus === 'synced').length;

  return (
    <section aria-labelledby="offline-workflow-heading" style={{ marginBottom: '28px' }}>
      <div
        style={{
          background: 'var(--surface)',
          border: '1px solid var(--line)',
          borderRadius: '16px',
          padding: '20px',
          display: 'grid',
          gap: '16px'
        }}
      >
        <div>
          <p className="eyebrow">Registro sintético verificable</p>
          <h2 id="offline-workflow-heading">Nueva inspección</h2>
          <p className="muted" data-testid="connection-status">
            Estado de red: {isOnline ? 'con conexión' : 'sin conexión'}.
          </p>
        </div>

        <form onSubmit={handleSubmit} aria-label="Registrar inspección sintética" style={{ display: 'grid', gap: '12px' }}>
          <label htmlFor="inspection-title">
            Título de la inspección
          </label>
          <input
            id="inspection-title"
            name="title"
            value={title}
            onChange={(event) => {
              setTitle(event.target.value);
              if (securityError) setSecurityError('');
            }}
            required
            maxLength={120}
            placeholder="Ej. Revisión sintética de laboratorio"
          />

          {securityError && (
            <p role="alert" style={{ color: 'var(--danger, #dc2626)', fontSize: '0.875rem' }} data-testid="security-error">
              {securityError}
            </p>
          )}

          <label htmlFor="inspection-status">Estado</label>
          <select id="inspection-status" name="status" value={status} onChange={(event) => setStatus(event.target.value as LocalInspection['status'])}>
            <option value="ok">Sin incidencias</option>
            <option value="attention">Requiere atención</option>
          </select>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <button type="button" onClick={requestLocation}>Usar ubicación</button>
            <button type="button" onClick={requestCamera}>Tomar foto de evidencia</button>
            <button type="submit">Guardar inspección</button>
          </div>
        </form>

        <p role="status" aria-live="polite" data-testid="workflow-message">{message}</p>
        <p role="status" aria-live="polite" data-testid="location-fallback-status">{locationMessage}</p>
        <p role="status" aria-live="polite" data-testid="camera-fallback-status">{cameraMessage}</p>

        {showCameraFallback && (
          <label htmlFor="camera-file-fallback">
            Adjuntar evidencia sintética
            <input id="camera-file-fallback" data-testid="camera-file-fallback" type="file" accept="image/*" />
          </label>
        )}

        <div aria-label="Resumen de sincronización">
          <p data-testid="pending-inspection-count">Pendientes: {pendingCount}</p>
          <p data-testid="synced-inspection-count">Sincronizadas: {syncedCount}</p>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button type="button" onClick={synchronizePending}>Sincronizar pendientes</button>
            {records.length > 0 && (
              <button type="button" onClick={handlePurge} style={{ background: 'transparent', border: '1px solid var(--line)' }}>
                Limpiar datos locales (Supresión LGPDPPSO)
              </button>
            )}
          </div>
        </div>

        <ul aria-label="Inspecciones registradas localmente" data-testid="local-inspection-list">
          {records.map((record) => (
            <li key={record.id} data-testid={`local-inspection-${record.id}`}>
              {record.title} — {record.syncStatus === 'pending' ? 'pendiente local' : 'sincronizada'}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
