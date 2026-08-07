'use client';

import { useState, type FormEvent } from 'react';
import type { SceneBuildingSelection } from './Scene';
import {
  BUILDING_LEASE_TYPES,
  BUILDING_STATUSES,
  EMPTY_BUILDING_FORM,
  buildingToForm,
  type BuildingFormValues,
  type BuildingRecord,
} from '@/lib/buildings';
import { BUILDING_MODEL_TYPES } from '@/lib/city-buildings';
import type { OperatorRecord } from '@/lib/operators';

type BuildingDetailsPanelProps = {
  building: BuildingRecord | null;
  error: string | null;
  isLoading: boolean;
  isOperatorsLoading: boolean;
  onCreate: (values: BuildingFormValues) => Promise<void>;
  onDelete: () => Promise<void>;
  onRetry: () => void;
  onUpdate: (values: BuildingFormValues) => Promise<void>;
  operatorError: string | null;
  operators: OperatorRecord[];
  selection: SceneBuildingSelection | null;
};

type PanelMode = 'create' | 'edit' | 'view';

const inputClassName =
  'mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200';

function displayDate(value: string) {
  if (!value) return 'Not specified';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString();
}

function safeWebsiteHref(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:'
      ? url.toString()
      : null;
  } catch {
    return null;
  }
}

function BuildingForm({
  initialValues,
  isSaving,
  mode,
  onCancel,
  onSubmit,
  operatorError,
  operators,
  isOperatorsLoading,
}: {
  initialValues: BuildingFormValues;
  isSaving: boolean;
  mode: 'create' | 'edit';
  onCancel?: () => void;
  onSubmit: (values: BuildingFormValues) => Promise<void>;
  operatorError: string | null;
  operators: OperatorRecord[];
  isOperatorsLoading: boolean;
}) {
  const [values, setValues] = useState(initialValues);

  const updateValue = <Key extends keyof BuildingFormValues>(
    key: Key,
    value: BuildingFormValues[Key],
  ) => {
    setValues((current) => ({ ...current, [key]: value }));
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await onSubmit(values);
  };

  return (
    <form className="space-y-4" onSubmit={submit}>
      <label className="block text-xs font-medium text-slate-600">
        Building type
        <select
          className={inputClassName}
          value={values.buildingType}
          onChange={(event) =>
            updateValue(
              'buildingType',
              event.target.value as BuildingFormValues['buildingType'],
            )
          }
        >
          {BUILDING_MODEL_TYPES.map(({ label, value }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>

      <label className="block text-xs font-medium text-slate-600">
        Building name
        <input
          required
          className={inputClassName}
          value={values.buildingName}
          onChange={(event) => updateValue('buildingName', event.target.value)}
        />
      </label>

      <label className="block text-xs font-medium text-slate-600">
        Operator
        <select
          required
          className={inputClassName}
          disabled={isOperatorsLoading}
          value={values.operatorId}
          onChange={(event) => {
            const operator = operators.find(
              ({ operatorId }) => operatorId === event.target.value,
            );
            updateValue('operatorId', operator?.operatorId ?? '');
            updateValue('operator', operator?.name ?? '');
          }}
        >
          <option disabled value="">
            {isOperatorsLoading
              ? 'Loading operators…'
              : operators.length
                ? 'Select an operator'
                : 'No operators available'}
          </option>
          {values.operatorId &&
          !operators.some(
            ({ operatorId }) => operatorId === values.operatorId,
          ) ? (
            <option value={values.operatorId}>
              {values.operator || values.operatorId} (unavailable)
            </option>
          ) : null}
          {operators.map((operator) => (
            <option key={operator.operatorId} value={operator.operatorId}>
              {operator.name}
            </option>
          ))}
        </select>
        {operatorError ? (
          <span className="mt-1 block text-xs text-red-600">
            {operatorError}
          </span>
        ) : null}
      </label>

      <label className="block text-xs font-medium text-slate-600">
        Address
        <input
          required
          className={inputClassName}
          value={values.address}
          onChange={(event) => updateValue('address', event.target.value)}
        />
      </label>

      <label className="block text-xs font-medium text-slate-600">
        Location
        <input
          required
          className={inputClassName}
          value={values.location}
          onChange={(event) => updateValue('location', event.target.value)}
        />
      </label>

      <label className="block text-xs font-medium text-slate-600">
        Website URL
        <input
          className={inputClassName}
          placeholder="https://example.com"
          type="url"
          value={values.websiteUrl}
          onChange={(event) => updateValue('websiteUrl', event.target.value)}
        />
      </label>

      <label className="block text-xs font-medium text-slate-600">
        Overview
        <textarea
          className={`${inputClassName} min-h-28 resize-y`}
          rows={4}
          value={values.overview}
          onChange={(event) => updateValue('overview', event.target.value)}
        />
      </label>

      <div className="grid grid-cols-2 gap-3">
        <label className="block text-xs font-medium text-slate-600">
          Lease type
          <select
            className={inputClassName}
            value={values.leaseType}
            onChange={(event) =>
              updateValue(
                'leaseType',
                event.target.value as BuildingFormValues['leaseType'],
              )
            }
          >
            {BUILDING_LEASE_TYPES.map((leaseType) => (
              <option key={leaseType}>{leaseType}</option>
            ))}
          </select>
        </label>

        <label className="block text-xs font-medium text-slate-600">
          Status
          <select
            className={inputClassName}
            value={values.status}
            onChange={(event) =>
              updateValue(
                'status',
                event.target.value as BuildingFormValues['status'],
              )
            }
          >
            {BUILDING_STATUSES.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </select>
        </label>
      </div>

      <label className="block text-xs font-medium text-slate-600">
        Available from
        <input
          className={inputClassName}
          type="date"
          value={values.availableFrom.slice(0, 10)}
          onChange={(event) => updateValue('availableFrom', event.target.value)}
        />
      </label>

      <div className="grid grid-cols-2 gap-3">
        <label className="block text-xs font-medium text-slate-600">
          Desks from
          <input
            min="0"
            className={inputClassName}
            type="number"
            value={values.numOfDesksFrom}
            onChange={(event) =>
              updateValue('numOfDesksFrom', event.target.value)
            }
          />
        </label>
        <label className="block text-xs font-medium text-slate-600">
          Desks to
          <input
            min="0"
            className={inputClassName}
            type="number"
            value={values.numOfDesksTo}
            onChange={(event) =>
              updateValue('numOfDesksTo', event.target.value)
            }
          />
        </label>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <label className="block text-xs font-medium text-slate-600">
          Size from
          <input
            min="0"
            className={inputClassName}
            type="number"
            value={values.sizeFrom}
            onChange={(event) => updateValue('sizeFrom', event.target.value)}
          />
        </label>
        <label className="block text-xs font-medium text-slate-600">
          Size to
          <input
            min="0"
            className={inputClassName}
            type="number"
            value={values.sizeTo}
            onChange={(event) => updateValue('sizeTo', event.target.value)}
          />
        </label>
        <label className="block text-xs font-medium text-slate-600">
          Spaces
          <input
            min="0"
            className={inputClassName}
            type="number"
            value={values.numOfSpaces}
            onChange={(event) => updateValue('numOfSpaces', event.target.value)}
          />
        </label>
      </div>

      <div className="sticky bottom-0 flex gap-2 bg-white pt-2">
        {onCancel ? (
          <button
            className="flex-1 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            type="button"
            onClick={onCancel}
          >
            Cancel
          </button>
        ) : null}
        <button
          className="flex-1 rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
          disabled={isSaving}
          type="submit"
        >
          {isSaving
            ? 'Saving…'
            : mode === 'create'
              ? 'Create building'
              : 'Save changes'}
        </button>
      </div>
    </form>
  );
}

export function BuildingDetailsPanel({
  building,
  error,
  isLoading,
  isOperatorsLoading,
  onCreate,
  onDelete,
  onRetry,
  onUpdate,
  operatorError,
  operators,
  selection,
}: BuildingDetailsPanelProps) {
  const [mode, setMode] = useState<PanelMode>(building ? 'view' : 'create');
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [mutationError, setMutationError] = useState<string | null>(null);
  const websiteHref = building ? safeWebsiteHref(building.websiteUrl) : null;

  const runMutation = async (operation: () => Promise<void>) => {
    setMutationError(null);
    setIsSaving(true);
    try {
      await operation();
      setMode('view');
    } catch (caughtError) {
      setMutationError(
        caughtError instanceof Error ? caughtError.message : 'Request failed.',
      );
    } finally {
      setIsSaving(false);
    }
  };

  const remove = async () => {
    setMutationError(null);
    setIsDeleting(true);
    try {
      await onDelete();
      setConfirmDelete(false);
      setMode('create');
    } catch (caughtError) {
      setMutationError(
        caughtError instanceof Error ? caughtError.message : 'Delete failed.',
      );
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <aside
      aria-hidden={!selection}
      className={`fixed inset-y-4 left-4 z-20 flex w-[min(390px,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-white/70 bg-white/95 shadow-2xl shadow-slate-950/20 backdrop-blur-xl transition duration-300 ease-out ${
        selection
          ? 'translate-x-0 opacity-100'
          : 'pointer-events-none -translate-x-[110%] opacity-0'
      }`}
    >
      <div className="border-b border-slate-100 px-6 py-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
              {selection?.modelLabel ?? 'Building'} · Plot{' '}
              {(selection?.plotIndex ?? 0) + 1}
            </p>
            <h1 className="mt-1 text-xl font-semibold tracking-tight text-slate-950">
              {building?.buildingName ?? 'Create building'}
            </h1>
          </div>
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-slate-600">
            {building?.status ?? 'New'}
          </span>
        </div>
        <p className="mt-2 text-xs text-slate-400">Press Esc to close</p>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-5">
        {isLoading ? (
          <div className="space-y-3" aria-label="Loading building information">
            {[72, 48, 96, 64].map((width) => (
              <div
                key={width}
                className="h-4 animate-pulse rounded bg-slate-100"
                style={{ width: `${width}%` }}
              />
            ))}
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-red-100 bg-red-50 p-4">
            <p className="text-sm font-semibold text-red-900">API unavailable</p>
            <p className="mt-1 text-sm text-red-700">{error}</p>
            <button
              className="mt-3 rounded-lg bg-red-900 px-3 py-2 text-xs font-semibold text-white"
              type="button"
              onClick={onRetry}
            >
              Retry
            </button>
          </div>
        ) : mode === 'create' ? (
          <>
            <p className="mb-4 text-sm leading-6 text-slate-500">
              Choose a model and enter its details. The new building will be
              placed automatically on the next free plot.
            </p>
            <BuildingForm
              initialValues={EMPTY_BUILDING_FORM}
              isSaving={isSaving}
              isOperatorsLoading={isOperatorsLoading}
              mode="create"
              operatorError={operatorError}
              operators={operators}
              onSubmit={(values) => runMutation(() => onCreate(values))}
            />
          </>
        ) : mode === 'edit' && building ? (
          <BuildingForm
            initialValues={buildingToForm(building, selection!.buildingType)}
            isSaving={isSaving}
            isOperatorsLoading={isOperatorsLoading}
            mode="edit"
            operatorError={operatorError}
            operators={operators}
            onCancel={() => setMode('view')}
            onSubmit={(values) => runMutation(() => onUpdate(values))}
          />
        ) : building ? (
          <div className="space-y-5">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                Operator
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-900">
                {building.operator || 'Not specified'}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                Location
              </p>
              <p className="mt-1 text-sm leading-6 text-slate-700">
                {[building.address, building.location].filter(Boolean).join(', ') ||
                  'Not specified'}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                Website
              </p>
              {websiteHref ? (
                <a
                  className="mt-1 block break-all text-sm font-medium text-blue-700 underline decoration-blue-200 underline-offset-2 hover:text-blue-900"
                  href={websiteHref}
                  rel="noreferrer"
                  target="_blank"
                >
                  {building.websiteUrl}
                </a>
              ) : (
                <p className="mt-1 break-all text-sm text-slate-700">
                  {building.websiteUrl || 'Not specified'}
                </p>
              )}
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                Overview
              </p>
              <p className="mt-1 whitespace-pre-wrap text-sm leading-6 text-slate-700">
                {building.overview || 'Not specified'}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-slate-50 p-3">
                <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  Lease
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-800">
                  {building.leaseType}
                </p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-3">
                <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  Available
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-800">
                  {displayDate(building.availableFrom)}
                </p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-3">
                <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  Desks
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-800">
                  {building.numOfDesksFrom}–{building.numOfDesksTo}
                </p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-3">
                <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  Size
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-800">
                  {building.sizeFrom}–{building.sizeTo} sq ft
                </p>
              </div>
            </div>

            <div className="flex gap-2 border-t border-slate-100 pt-4">
              <button
                className="flex-1 rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
                type="button"
                onClick={() => setMode('edit')}
              >
                Edit
              </button>
              {confirmDelete ? (
                <button
                  className="flex-1 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-500 disabled:opacity-50"
                  disabled={isDeleting}
                  type="button"
                  onClick={remove}
                >
                  {isDeleting ? 'Deleting…' : 'Confirm delete'}
                </button>
              ) : (
                <button
                  className="flex-1 rounded-xl border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-700 hover:bg-red-50"
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                >
                  Delete
                </button>
              )}
            </div>
          </div>
        ) : null}

        {mutationError ? (
          <p
            aria-live="polite"
            className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700"
          >
            {mutationError}
          </p>
        ) : null}
      </div>
    </aside>
  );
}
