'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Scene, { type SceneBuildingSelection } from './Scene';
import { BuildingDetailsPanel } from './BuildingDetailsPanel';
import { AdminCreateDialog, type AdminDialogKind } from './AdminCreateDialog';
import {
  createBuilding,
  createBuildingPayload,
  deleteBuilding,
  getBuildings,
  updateBuilding,
  updateBuildingPayload,
  type BuildingFormValues,
  type BuildingRecord,
} from '@/lib/buildings';
import {
  CITY_CAPACITY,
  assignCityBuildings,
  createCityExternalId,
  findNextFreePlot,
  getBuildingModelLabel,
} from '@/lib/city-buildings';
import { getOperators, type OperatorRecord } from '@/lib/operators';

export default function BuildingManagement() {
  const [buildings, setBuildings] = useState<BuildingRecord[]>([]);
  const [selection, setSelection] = useState<SceneBuildingSelection | null>(
    null,
  );
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isOperatorsLoading, setIsOperatorsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [operatorError, setOperatorError] = useState<string | null>(null);
  const [operators, setOperators] = useState<OperatorRecord[]>([]);
  const [adminDialog, setAdminDialog] = useState<AdminDialogKind | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const loadBuildings = async () => {
    setIsLoading(true);
    setError(null);
    try {
      setBuildings(await getBuildings());
    } catch (caughtError) {
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : 'Unable to load buildings.',
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    async function initBuildings() {
      try {
        const buildings = await getBuildings();
        setBuildings(buildings);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    }

    void initBuildings();
  }, []);

  useEffect(() => {
    async function initOperators() {
      try {
        const operators = await getOperators();
        setOperators(
          [...operators].sort((first, second) =>
            first.name.localeCompare(second.name),
          ),
        );
      } catch (e) {
        console.log(e);
      } finally {
        setIsOperatorsLoading(false);
      }
    }

    initOperators();
  }, []);

  const sceneBuildings = useMemo(
    () => assignCityBuildings(buildings),
    [buildings],
  );
  const nextFreePlot = useMemo(
    () => findNextFreePlot(sceneBuildings),
    [sceneBuildings],
  );
  const selectedBuilding = selection
    ? (buildings.find(
        ({ buildingId }) => buildingId === selection.buildingId,
      ) ?? null)
    : null;
  const createSelection: SceneBuildingSelection | null =
    isCreateOpen && nextFreePlot !== null
      ? {
          buildingId: '',
          buildingType: 'generic',
          modelLabel: 'Choose a building type',
          plotIndex: nextFreePlot,
        }
      : null;
  const panelSelection = selection ?? createSelection;

  const selectBuilding = useCallback(
    (nextSelection: SceneBuildingSelection | null) => {
      setSelection(nextSelection);
      setIsCreateOpen(false);
    },
    [],
  );

  const createSelectedBuilding = async (values: BuildingFormValues) => {
    const plotIndex = findNextFreePlot(sceneBuildings);
    if (plotIndex === null) throw new Error('The city has no free plots.');

    const externalId = createCityExternalId(plotIndex, values.buildingType);
    const created = await createBuilding(
      createBuildingPayload(values, externalId),
    );
    const nextSelection: SceneBuildingSelection = {
      buildingId: created.buildingId,
      buildingType: values.buildingType,
      modelLabel: getBuildingModelLabel(values.buildingType),
      plotIndex,
    };

    setBuildings((current) => [...current, created]);
    setSelection(nextSelection);
    setIsCreateOpen(false);
  };

  const updateSelectedBuilding = async (values: BuildingFormValues) => {
    if (!selection || !selectedBuilding) return;

    const externalId = createCityExternalId(
      selection.plotIndex,
      values.buildingType,
    );
    const updated = await updateBuilding(
      selectedBuilding.buildingId,
      updateBuildingPayload(values, externalId),
    );

    setBuildings((current) =>
      current.map((building) =>
        building.buildingId === updated.buildingId ? updated : building,
      ),
    );
    setSelection({
      ...selection,
      buildingType: values.buildingType,
      modelLabel: getBuildingModelLabel(values.buildingType),
    });
  };

  const deleteSelectedBuilding = async () => {
    if (!selectedBuilding) return;

    await deleteBuilding(selectedBuilding.buildingId);
    setBuildings((current) =>
      current.filter(
        ({ buildingId }) => buildingId !== selectedBuilding.buildingId,
      ),
    );
    setSelection(null);
  };

  const panelKey = `${panelSelection?.buildingId || 'create'}:${panelSelection?.plotIndex ?? 'closed'}:${selectedBuilding?.buildingId ?? 'new'}`;
  const cityIsFull = nextFreePlot === null;

  return (
    <main className="relative h-screen w-full overflow-hidden bg-black">
      <Scene
        buildings={sceneBuildings}
        selectedBuildingId={selection?.buildingId ?? null}
        onBuildingSelect={selectBuilding}
      />

      {!panelSelection ? (
        <div className="fixed left-5 top-5 z-20 flex flex-wrap items-center gap-2">
          <button
            className="rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white shadow-xl shadow-slate-950/25 transition hover:-translate-y-0.5 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
            disabled={cityIsFull}
            type="button"
            onClick={() => setIsCreateOpen(true)}
          >
            + Add building
          </button>
          <button
            className="rounded-2xl bg-white/95 px-4 py-3 text-sm font-semibold text-slate-800 shadow-lg backdrop-blur transition hover:-translate-y-0.5 hover:bg-white"
            type="button"
            onClick={() => setAdminDialog('operator')}
          >
            + Add operator
          </button>
          <button
            className="rounded-2xl bg-white/95 px-4 py-3 text-sm font-semibold text-slate-800 shadow-lg backdrop-blur transition hover:-translate-y-0.5 hover:bg-white"
            type="button"
            onClick={() => setAdminDialog('user')}
          >
            + Add user
          </button>
          <span className="rounded-full bg-white/90 px-3 py-2 text-xs font-semibold text-slate-600 shadow backdrop-blur">
            {sceneBuildings.length}/{CITY_CAPACITY} plots
          </span>
        </div>
      ) : null}

      <BuildingDetailsPanel
        key={panelKey}
        building={selectedBuilding}
        error={error}
        isLoading={isLoading}
        isOperatorsLoading={isOperatorsLoading}
        operatorError={operatorError}
        operators={operators}
        selection={panelSelection}
        onCreate={createSelectedBuilding}
        onDelete={deleteSelectedBuilding}
        onRetry={() => void loadBuildings()}
        onUpdate={updateSelectedBuilding}
      />

      {adminDialog ? (
        <AdminCreateDialog
          key={adminDialog}
          kind={adminDialog}
          onClose={() => setAdminDialog(null)}
          onCreated={(message) => {
            setNotice(message);
            window.setTimeout(() => setNotice(null), 3500);
          }}
          onOperatorCreated={(operator) => {
            setOperatorError(null);
            setOperators((current) =>
              [...current, operator].sort((first, second) =>
                first.name.localeCompare(second.name),
              ),
            );
          }}
        />
      ) : null}

      {notice ? (
        <p
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 rounded-2xl bg-emerald-950 px-4 py-3 text-sm font-semibold text-white shadow-xl"
        >
          {notice}
        </p>
      ) : null}
    </main>
  );
}
