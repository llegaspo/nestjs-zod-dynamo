'use client';

import { useState, type FormEvent } from 'react';
import {
  EMPTY_OPERATOR_FORM,
  OPERATOR_FUNDING_ROUNDS,
  OPERATOR_GROWTH_PROFILES,
  OPERATOR_SECTOR_TYPES,
  createOperator,
  type OperatorFormValues,
  type OperatorRecord,
} from '@/lib/operators';
import {
  EMPTY_USER_FORM,
  createUser,
  type UserFormValues,
} from '@/lib/users';

export type AdminDialogKind = 'operator' | 'user';

type AdminCreateDialogProps = {
  kind: AdminDialogKind;
  onClose: () => void;
  onCreated: (message: string) => void;
  onOperatorCreated: (operator: OperatorRecord) => void;
};

const inputClassName =
  'mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200';

function formatOption(value: string) {
  return value
    .toLowerCase()
    .split('_')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export function AdminCreateDialog({
  kind,
  onClose,
  onCreated,
  onOperatorCreated,
}: AdminCreateDialogProps) {
  const [operatorValues, setOperatorValues] = useState(EMPTY_OPERATOR_FORM);
  const [userValues, setUserValues] = useState(EMPTY_USER_FORM);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateOperator = <Key extends keyof OperatorFormValues>(
    key: Key,
    value: OperatorFormValues[Key],
  ) => {
    setOperatorValues((current) => ({ ...current, [key]: value }));
  };

  const updateUser = <Key extends keyof UserFormValues>(
    key: Key,
    value: UserFormValues[Key],
  ) => {
    setUserValues((current) => ({ ...current, [key]: value }));
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setIsSaving(true);

    try {
      if (kind === 'operator') {
        const operator = await createOperator(operatorValues);
        onOperatorCreated(operator);
        onCreated(`${operator.name} was added as an operator.`);
      } else {
        const user = await createUser(userValues);
        onCreated(`${user.firstName} ${user.lastName} was added as a user.`);
      }
      onClose();
    } catch (caughtError) {
      setError(
        caughtError instanceof Error ? caughtError.message : 'Request failed.',
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div
      aria-modal="true"
      className="fixed inset-0 z-40 grid place-items-center bg-slate-950/45 p-4 backdrop-blur-sm"
      role="dialog"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section className="max-h-[calc(100vh-2rem)] w-full max-w-md overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
              Management
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-slate-950">
              Add {kind}
            </h2>
          </div>
          <button
            aria-label="Close dialog"
            className="rounded-full bg-slate-100 px-3 py-1.5 text-sm font-semibold text-slate-600 hover:bg-slate-200"
            type="button"
            onClick={onClose}
          >
            Close
          </button>
        </div>

        <form className="mt-6 space-y-4" onSubmit={submit}>
          {kind === 'operator' ? (
            <>
              <label className="block text-xs font-medium text-slate-600">
                Operator name
                <input
                  required
                  className={inputClassName}
                  value={operatorValues.name}
                  onChange={(event) => updateOperator('name', event.target.value)}
                />
              </label>

              <label className="block text-xs font-medium text-slate-600">
                Lease type
                <select
                  className={inputClassName}
                  value={operatorValues.leaseType}
                  onChange={(event) =>
                    updateOperator(
                      'leaseType',
                      event.target.value as OperatorFormValues['leaseType'],
                    )
                  }
                >
                  {['MANAGED', 'SERVICED', 'LEASED'].map((value) => (
                    <option key={value} value={value}>
                      {formatOption(value)}
                    </option>
                  ))}
                </select>
              </label>

              <div className="grid grid-cols-2 gap-3">
                <label className="block text-xs font-medium text-slate-600">
                  Funding round
                  <select
                    className={inputClassName}
                    value={operatorValues.fundingRound}
                    onChange={(event) =>
                      updateOperator(
                        'fundingRound',
                        event.target
                          .value as OperatorFormValues['fundingRound'],
                      )
                    }
                  >
                    {OPERATOR_FUNDING_ROUNDS.map((value) => (
                      <option key={value} value={value}>
                        {formatOption(value)}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block text-xs font-medium text-slate-600">
                  Growth profile
                  <select
                    className={inputClassName}
                    value={operatorValues.growthProfile}
                    onChange={(event) =>
                      updateOperator(
                        'growthProfile',
                        event.target
                          .value as OperatorFormValues['growthProfile'],
                      )
                    }
                  >
                    {OPERATOR_GROWTH_PROFILES.map((value) => (
                      <option key={value} value={value}>
                        {formatOption(value)}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="block text-xs font-medium text-slate-600">
                Sector
                <select
                  className={inputClassName}
                  value={operatorValues.sectorType}
                  onChange={(event) =>
                    updateOperator(
                      'sectorType',
                      event.target.value as OperatorFormValues['sectorType'],
                    )
                  }
                >
                  {OPERATOR_SECTOR_TYPES.map((value) => (
                    <option key={value} value={value}>
                      {formatOption(value)}
                    </option>
                  ))}
                </select>
              </label>

            </>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-3">
                <label className="block text-xs font-medium text-slate-600">
                  First name
                  <input
                    required
                    className={inputClassName}
                    value={userValues.firstName}
                    onChange={(event) =>
                      updateUser('firstName', event.target.value)
                    }
                  />
                </label>
                <label className="block text-xs font-medium text-slate-600">
                  Last name
                  <input
                    required
                    className={inputClassName}
                    value={userValues.lastName}
                    onChange={(event) =>
                      updateUser('lastName', event.target.value)
                    }
                  />
                </label>
              </div>

              <label className="block text-xs font-medium text-slate-600">
                Email
                <input
                  required
                  className={inputClassName}
                  type="email"
                  value={userValues.email}
                  onChange={(event) => updateUser('email', event.target.value)}
                />
              </label>

              <label className="block text-xs font-medium text-slate-600">
                Role
                <select
                  className={inputClassName}
                  value={userValues.userRole}
                  onChange={(event) =>
                    updateUser(
                      'userRole',
                      event.target.value as UserFormValues['userRole'],
                    )
                  }
                >
                  <option value="USER">User</option>
                  <option value="ADMIN">Admin</option>
                </select>
              </label>

              <label className="block text-xs font-medium text-slate-600">
                Country
                <input
                  className={inputClassName}
                  value={userValues.country}
                  onChange={(event) => updateUser('country', event.target.value)}
                />
              </label>
            </>
          )}

          {error ? (
            <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          ) : null}

          <div className="flex gap-2 pt-2">
            <button
              className="flex-1 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              type="button"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              className="flex-1 rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
              disabled={isSaving}
              type="submit"
            >
              {isSaving ? 'Saving…' : `Add ${kind}`}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
