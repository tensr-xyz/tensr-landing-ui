'use client';

import { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import type { ChangeEvent, DragEvent } from 'react';
import { mobile } from '@/components/paper/mobile';
import { APP_LOGIN, SectionRule } from '@/components/paper/shell';
import { SavWorkerClient } from '@/lib/sav-viewer/client';
import {
  formatBytes,
  sizeBucket,
  summariseValueLabels,
  valueLabelLines,
} from '@/lib/sav-viewer/format';
import type { ExportFormat, SavSummary, VariableInfo } from '@/lib/sav-viewer/types';
import { PREVIEW_ROWS } from '@/lib/sav-viewer/types';
import {
  captureSavViewerDownload,
  captureSavViewerLoaded,
  captureSavViewerOpenInTensr,
} from '@/lib/posthog-client';

/**
 * The app reads `returnTo` (a same-origin path) on /login, see tensr-platform-web
 * `src/proxy.ts`. `/flow` is the project list. The file itself is never passed.
 */
const OPEN_IN_TENSR = `${APP_LOGIN}?${new URLSearchParams({ returnTo: '/flow' })}`;

const PAGE_SIZE = 100;
const MAX_PREVIEW_COLUMNS = 100;

type Loaded = { name: string; size: number; summary: SavSummary };
type Status =
  | { kind: 'idle' }
  | { kind: 'reading'; name: string }
  | { kind: 'error'; message: string };
type Tab = 'variables' | 'data';
type Answers = 'labels' | 'codes';

export function SavViewer() {
  const clientRef = useRef<SavWorkerClient | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const requestRef = useRef(0);
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const [loaded, setLoaded] = useState<Loaded | null>(null);
  const [tab, setTab] = useState<Tab>('variables');
  const [answers, setAnswers] = useState<Answers>('labels');
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [dragging, setDragging] = useState(false);
  const [building, setBuilding] = useState<ExportFormat | null>(null);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const deferredQuery = useDeferredValue(query);

  const getClient = useCallback(() => {
    if (!clientRef.current) clientRef.current = new SavWorkerClient();
    return clientRef.current;
  }, []);

  useEffect(() => () => clientRef.current?.terminate(), []);

  const openFile = useCallback(
    async (file: File | undefined) => {
      if (!file) return;
      if (!/\.z?sav$/i.test(file.name)) {
        setStatus({ kind: 'error', message: 'Choose an SPSS file ending in .sav or .zsav.' });
        return;
      }
      const request = ++requestRef.current;
      setStatus({ kind: 'reading', name: file.name });
      setLoaded(null);
      setDownloadError(null);
      try {
        const summary = await getClient().parse(file);
        if (request !== requestRef.current) return;
        setLoaded({ name: file.name, size: file.size, summary });
        setStatus({ kind: 'idle' });
        setTab('variables');
        setQuery('');
        setLimit(PAGE_SIZE);
        captureSavViewerLoaded({
          variables: summary.variables.length,
          rows: summary.rowCount,
          size_bucket: sizeBucket(file.size),
        });
      } catch (error) {
        if (request !== requestRef.current) return;
        setStatus({
          kind: 'error',
          message: error instanceof Error ? error.message : 'We could not open this file.',
        });
      }
    },
    [getClient]
  );

  const onPick = (event: ChangeEvent<HTMLInputElement>) => {
    void openFile(event.target.files?.[0]);
    event.target.value = '';
  };

  const onDrop = (event: DragEvent) => {
    event.preventDefault();
    setDragging(false);
    void openFile(event.dataTransfer.files?.[0]);
  };

  const download = async (format: ExportFormat) => {
    if (!loaded || building) return;
    setBuilding(format);
    setDownloadError(null);
    try {
      const blob = await getClient().export(format, answers === 'labels');
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${loaded.name.replace(/\.z?sav$/i, '')}.${format}`;
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10_000);
      captureSavViewerDownload({ format, answers });
    } catch (error) {
      setDownloadError(error instanceof Error ? error.message : 'The download failed.');
    } finally {
      setBuilding(null);
    }
  };

  const filtered = useMemo(() => {
    if (!loaded) return [];
    const needle = deferredQuery.trim().toLowerCase();
    if (!needle) return loaded.summary.variables;
    return loaded.summary.variables.filter(
      v =>
        v.name.toLowerCase().includes(needle) ||
        v.label.toLowerCase().includes(needle) ||
        v.valueLabels.some(l => l.label.toLowerCase().includes(needle))
    );
  }, [loaded, deferredQuery]);

  return (
    <div className="flex flex-col">
      <SectionRule left="Try it" right="Works with .sav and .zsav" />
      <div className="h-6" />

      <p className="sr-only" role="status" aria-live="polite">
        {status.kind === 'reading' ? `Reading ${status.name}` : ''}
        {loaded
          ? `Opened ${loaded.summary.rowCount} respondents and ${loaded.summary.variables.length} variables`
          : ''}
      </p>

      {loaded ? (
        <>
          <FileBar
            loaded={loaded}
            building={building}
            onDownload={download}
            onReplace={() => inputRef.current?.click()}
          />
          {downloadError ? (
            <p
              role="alert"
              className="border-x border-[#14473A] bg-white px-6 pb-4 text-[15px] text-[#A15C12]"
            >
              {downloadError}
            </p>
          ) : null}
          <div className="flex flex-col border-x border-b border-[#14473A] bg-white">
            <Toolbar
              tab={tab}
              onTab={setTab}
              answers={answers}
              onAnswers={setAnswers}
              query={query}
              onQuery={value => {
                setQuery(value);
                setLimit(PAGE_SIZE);
              }}
            />
            {tab === 'variables' ? (
              <VariableTable
                variables={filtered}
                total={loaded.summary.variables.length}
                limit={limit}
                onMore={() => setLimit(current => current + PAGE_SIZE * 2)}
              />
            ) : (
              <DataPreview summary={loaded.summary} answers={answers} />
            )}
            <div className="flex items-center justify-between gap-4 bg-[#E8F1ED] px-6 py-4 text-[16px] leading-5 mobile:flex-col mobile:items-start mobile:gap-2 mobile:px-4">
              <p>
                Want a banner table from this file? Tensr builds weighted, sig-tested tabs from the
                same .sav.
              </p>
              <a
                href={OPEN_IN_TENSR}
                onClick={captureSavViewerOpenInTensr}
                className="shrink-0 underline decoration-1 underline-offset-2"
              >
                Open it in Tensr →
              </a>
            </div>
          </div>
        </>
      ) : (
        <Dropzone
          status={status}
          dragging={dragging}
          onDragState={setDragging}
          onDrop={onDrop}
          onChoose={() => inputRef.current?.click()}
        />
      )}

      <input
        ref={inputRef}
        type="file"
        accept=".sav,.zsav"
        className="sr-only"
        aria-label="Choose a .sav or .zsav file"
        tabIndex={-1}
        onChange={onPick}
      />
    </div>
  );
}

function Dropzone({
  status,
  dragging,
  onDragState,
  onDrop,
  onChoose,
}: {
  status: Status;
  dragging: boolean;
  onDragState: (value: boolean) => void;
  onDrop: (event: DragEvent) => void;
  onChoose: () => void;
}) {
  const reading = status.kind === 'reading';
  return (
    <div
      onDragOver={event => {
        event.preventDefault();
        onDragState(true);
      }}
      onDragLeave={() => onDragState(false)}
      onDrop={onDrop}
      className={`flex flex-col items-center justify-center gap-4 border border-dashed border-[#14473A] px-6 py-16 text-center mobile:px-4 mobile:py-12 ${
        dragging ? 'bg-[#E8F1ED]' : 'bg-white'
      }`}
    >
      <p className="text-[28px] leading-9 tracking-[-0.03em] mobile:text-[24px] mobile:leading-8">
        {reading ? `Reading ${status.name}…` : 'Drop a .sav or .zsav file here'}
      </p>
      <p className="max-w-[520px] text-[16px] leading-6 text-[#3D6A5E]">
        {reading
          ? 'Large files can take a few seconds. Nothing leaves your device.'
          : 'It opens on this device. Nothing is uploaded.'}
      </p>
      {status.kind === 'error' ? (
        <p role="alert" className="max-w-[560px] text-[15px] leading-5 text-[#A15C12]">
          {status.message}
        </p>
      ) : null}
      <button
        type="button"
        onClick={onChoose}
        disabled={reading}
        className={`bg-[#14473A] px-6 py-3.5 text-[16px] leading-5 text-[#F9F4EB] disabled:opacity-60 ${mobile.primary}`}
      >
        {reading ? 'Reading…' : 'Choose a file'}
      </button>
    </div>
  );
}

function FileBar({
  loaded,
  building,
  onDownload,
  onReplace,
}: {
  loaded: Loaded;
  building: ExportFormat | null;
  onDownload: (format: ExportFormat) => void;
  onReplace: () => void;
}) {
  const { summary } = loaded;
  return (
    <div className="flex items-center justify-between gap-6 border border-[#14473A] bg-white px-6 py-5.5 mobile:flex-col mobile:items-stretch mobile:gap-4 mobile:px-4">
      <div className="flex min-w-0 flex-col gap-1">
        <p className="break-all font-mono text-[16px] leading-5.5" style={monoStyle}>
          {loaded.name}
        </p>
        <p className="text-[15px] leading-5 text-[#3D6A5E]">
          {summary.rowCount.toLocaleString('en-GB')} respondents ·{' '}
          {summary.variables.length.toLocaleString('en-GB')} variables · {formatBytes(loaded.size)}{' '}
          · read on this device ·{' '}
          <button type="button" onClick={onReplace} className="underline underline-offset-2">
            Open another file
          </button>
        </p>
      </div>
      <div className="flex shrink-0 gap-2.5 mobile:flex-col">
        <button
          type="button"
          onClick={() => onDownload('csv')}
          disabled={building !== null}
          className="border border-[#14473A] px-4 py-2.75 text-[15px] leading-4.5 disabled:opacity-60 mobile:h-[52px]"
        >
          {building === 'csv' ? 'Building CSV…' : 'Download CSV'}
        </button>
        <button
          type="button"
          onClick={() => onDownload('xlsx')}
          disabled={building !== null}
          className="bg-[#14473A] px-4 py-2.75 text-[15px] leading-4.5 text-white disabled:opacity-60 mobile:h-[52px]"
        >
          {building === 'xlsx' ? 'Building Excel…' : 'Download Excel'}
        </button>
      </div>
    </div>
  );
}

const monoStyle = { fontFamily: "'JetBrains Mono', ui-monospace, Menlo, monospace" } as const;

function Toolbar({
  tab,
  onTab,
  answers,
  onAnswers,
  query,
  onQuery,
}: {
  tab: Tab;
  onTab: (tab: Tab) => void;
  answers: Answers;
  onAnswers: (answers: Answers) => void;
  query: string;
  onQuery: (query: string) => void;
}) {
  const tabs: [Tab, string][] = [
    ['variables', 'Variables'],
    ['data', `First ${PREVIEW_ROWS} rows`],
  ];
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#14473A33] bg-[#F6F6F3] px-6 py-3 mobile:px-4">
      <div role="tablist" aria-label="View" className="flex gap-1">
        {tabs.map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            id={`sav-tab-${id}`}
            aria-selected={tab === id}
            aria-controls="sav-panel"
            onClick={() => onTab(id)}
            className={`px-3.5 py-2 text-[15px] leading-4.5 ${
              tab === id ? 'bg-[#14473A] text-white' : 'border border-[#14473A33]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-4 mobile:w-full">
        <div
          role="group"
          aria-label="Show answers as"
          className="flex items-center gap-2 text-[14px]"
        >
          <span className="text-[#3D6A5E]">Answers</span>
          {(['labels', 'codes'] as const).map(value => (
            <button
              key={value}
              type="button"
              aria-pressed={answers === value}
              onClick={() => onAnswers(value)}
              className={`px-2.5 py-1.5 capitalize leading-4.5 ${
                answers === value
                  ? 'border border-[#14473A] bg-white'
                  : 'border border-transparent text-[#3D6A5E]'
              }`}
            >
              {value}
            </button>
          ))}
        </div>
        {tab === 'variables' ? (
          <>
            <label htmlFor="sav-search" className="sr-only">
              Search variables
            </label>
            <input
              id="sav-search"
              type="search"
              value={query}
              onChange={event => onQuery(event.target.value)}
              placeholder="Search variables"
              className="h-9 w-60 border border-[#14473A33] bg-white px-3 text-[15px] placeholder:text-[#3D6A5E] mobile:h-11 mobile:w-full"
            />
          </>
        ) : null}
      </div>
    </div>
  );
}

function VariableTable({
  variables,
  total,
  limit,
  onMore,
}: {
  variables: VariableInfo[];
  total: number;
  limit: number;
  onMore: () => void;
}) {
  const [open, setOpen] = useState<string | null>(null);
  const shown = variables.slice(0, limit);
  return (
    <div role="tabpanel" id="sav-panel" aria-labelledby="sav-tab-variables">
      <div className="flex border-b border-[#14473A33] bg-[#F6F6F3] px-6 py-3 text-[14px] leading-4.5 text-[#3D6A5E] mobile:hidden">
        <div className="w-35 shrink-0">Variable</div>
        <div className="grow basis-0">Label</div>
        <div className="w-30 shrink-0">Type</div>
        <div className="grow basis-0">Value labels</div>
      </div>
      <div className="max-h-[640px] overflow-y-auto">
        {shown.map(variable => {
          const expanded = open === variable.name;
          const long = variable.valueLabels.length > 3;
          return (
            <div
              key={variable.name}
              className="flex gap-0 border-b border-[#14473A1A] px-6 py-3.5 text-[15px] leading-4.5 mobile:flex-col mobile:gap-1.5 mobile:px-4"
            >
              <div className="w-35 shrink-0 break-words font-mono" style={monoStyle}>
                {variable.name}
              </div>
              <div className="grow basis-0 pr-4">{variable.label || '—'}</div>
              <div className="w-30 shrink-0 text-[#3D6A5E]">{variable.typeLabel}</div>
              <div className="grow basis-0 text-[#3D6A5E]">
                {expanded ? (
                  <ul className="flex flex-col gap-1">
                    {valueLabelLines(variable).map(line => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                ) : (
                  summariseValueLabels(variable)
                )}
                {long ? (
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setOpen(expanded ? null : variable.name)}
                    className="ml-2 underline underline-offset-2"
                  >
                    {expanded ? 'Show less' : `All ${variable.valueLabels.length}`}
                  </button>
                ) : null}
              </div>
            </div>
          );
        })}
        {variables.length === 0 ? (
          <p className="px-6 py-8 text-[15px] text-[#3D6A5E]">No variables match your search.</p>
        ) : null}
      </div>
      <div className="flex items-center justify-between gap-4 px-6 py-3 text-[14px] leading-4.5 text-[#3D6A5E] mobile:px-4">
        <p>
          Showing {Math.min(limit, variables.length).toLocaleString('en-GB')} of{' '}
          {variables.length.toLocaleString('en-GB')}
          {variables.length !== total
            ? ` matching (${total.toLocaleString('en-GB')} total)`
            : ''}{' '}
          variables
        </p>
        {variables.length > limit ? (
          <button type="button" onClick={onMore} className="underline underline-offset-2">
            Show more
          </button>
        ) : null}
      </div>
    </div>
  );
}

function DataPreview({ summary, answers }: { summary: SavSummary; answers: Answers }) {
  const rows = answers === 'labels' ? summary.previewLabels : summary.previewCodes;
  const columns = summary.variables.slice(0, MAX_PREVIEW_COLUMNS);
  return (
    <div role="tabpanel" id="sav-panel" aria-labelledby="sav-tab-data">
      <div className="max-h-[560px] overflow-auto">
        <table className="min-w-full border-collapse text-left text-[15px] leading-4.5">
          <thead>
            <tr className="bg-[#F6F6F3]">
              <th
                scope="col"
                className="sticky top-0 bg-[#F6F6F3] px-4 py-3 text-[14px] font-normal text-[#3D6A5E]"
              >
                #
              </th>
              {columns.map(variable => (
                <th
                  key={variable.name}
                  scope="col"
                  className="sticky top-0 whitespace-nowrap bg-[#F6F6F3] px-4 py-3 font-mono text-[14px] font-normal"
                  style={monoStyle}
                  title={variable.label || undefined}
                >
                  {variable.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr key={rowIndex} className="border-t border-[#14473A1A]">
                <td className="px-4 py-3 text-[#3D6A5E]">{rowIndex + 1}</td>
                {columns.map((variable, col) => (
                  <td
                    key={variable.name}
                    className="max-w-[260px] truncate whitespace-nowrap px-4 py-3"
                  >
                    {row[col]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="border-t border-[#14473A1A] px-6 py-3 text-[14px] leading-4.5 text-[#3D6A5E] mobile:px-4">
        First {rows.length.toLocaleString('en-GB')} of {summary.rowCount.toLocaleString('en-GB')}{' '}
        respondents
        {summary.variables.length > columns.length
          ? `, first ${columns.length} of ${summary.variables.length.toLocaleString('en-GB')} variables. Download the file for all of them.`
          : '.'}
      </p>
    </div>
  );
}
