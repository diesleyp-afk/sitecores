import { FormEvent, useCallback, useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  AlertCircle,
  Check,
  CloudDownload,
  CloudUpload,
  ExternalLink,
  FileJson,
  FileText,
  Folder,
  LogOut,
  RefreshCw,
  RotateCcw,
  Search,
  Trash2,
} from 'lucide-react';
import {
  clearAccessToken,
  googleSignIn,
  initAuth,
  logout,
} from '../services/googleAuth';
import {
  DriveAuthError,
  DriveFileItem,
  downloadDriveTextFile,
  findFileInFolder,
  findOrCreateFolder,
  listDriveFiles,
  trashDriveFile,
  uploadTextFileToDrive,
} from '../services/googleDrive';
import {
  EditableClinicContent,
  buildAgentBriefMarkdown,
  parseImportedClinicContent,
  serializeClinicContentJson,
} from '../utils/clinicContentExchange';

interface GoogleDriveWorkspaceProps {
  content: EditableClinicContent;
  importedSourceName: string | null;
  onApplyImportedContent: (content: EditableClinicContent, fileName: string) => void;
  onResetContent: () => void;
}

interface PendingConfirmAction {
  title: string;
  description: string;
  confirmLabel: string;
  tone: 'navy' | 'danger';
  items?: string[];
  onConfirm: () => Promise<void>;
}

const EXPORT_FOLDER_NAME = 'Clínica Cores — Conteúdo e Agentes';
const EXPORT_JSON_NAME = 'clinica-cores-conteudo.json';
const EXPORT_BRIEF_NAME = 'clinica-cores-briefing.md';

function formatDriveDate(iso?: string): string {
  if (!iso) return 'Sem data';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return 'Sem data';
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

function describeMimeType(mimeType: string): string {
  if (mimeType === 'application/vnd.google-apps.folder') return 'Pasta';
  if (mimeType === 'application/vnd.google-apps.document') return 'Google Docs';
  if (mimeType === 'application/vnd.google-apps.spreadsheet') return 'Google Sheets';
  if (mimeType === 'application/json') return 'JSON';
  if (mimeType === 'text/markdown') return 'Markdown';
  if (mimeType.startsWith('text/')) return 'Texto';
  return 'Arquivo';
}

function isImportableJsonCandidate(file: DriveFileItem): boolean {
  return (
    file.mimeType === 'application/json' ||
    file.name.toLowerCase().endsWith('.json') ||
    file.mimeType === 'text/plain' ||
    file.mimeType === 'application/vnd.google-apps.document'
  );
}

export function GoogleDriveWorkspace({
  content,
  importedSourceName,
  onApplyImportedContent,
  onResetContent,
}: GoogleDriveWorkspaceProps) {
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [needsAuth, setNeedsAuth] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [authNotice, setAuthNotice] = useState<string | null>(null);

  const [files, setFiles] = useState<DriveFileItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoadingFiles, setIsLoadingFiles] = useState(false);
  const [driveError, setDriveError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [lastExportLinks, setLastExportLinks] = useState<
    { name: string; url?: string }[]
  >([]);
  const [isBusy, setIsBusy] = useState(false);
  const [pendingConfirm, setPendingConfirm] = useState<PendingConfirmAction | null>(null);

  const handleAuthExpired = useCallback((message?: string) => {
    clearAccessToken();
    setToken(null);
    setNeedsAuth(true);
    setFiles([]);
    setAuthNotice(
      message ??
        'Sua sessão com o Google Drive expirou. Entre novamente com o Google para continuar.',
    );
  }, []);

  const fetchFiles = useCallback(
    async (accessToken: string, query = '') => {
      setIsLoadingFiles(true);
      setDriveError(null);
      try {
        const result = await listDriveFiles(accessToken, query);
        setFiles(result);
      } catch (err) {
        if (err instanceof DriveAuthError) {
          handleAuthExpired(err.message);
        } else {
          setDriveError(
            err instanceof Error
              ? err.message
              : 'Não foi possível carregar os arquivos do Google Drive.',
          );
        }
      } finally {
        setIsLoadingFiles(false);
      }
    },
    [handleAuthExpired],
  );

  useEffect(() => {
    const unsubscribe = initAuth(
      (signedInUser, accessToken) => {
        setUser(signedInUser);
        setToken(accessToken);
        setNeedsAuth(false);
        setIsCheckingAuth(false);
        void fetchFiles(accessToken, '');
      },
      () => {
        setUser(null);
        setToken(null);
        setNeedsAuth(true);
        setIsCheckingAuth(false);
      },
    );
    return unsubscribe;
  }, [fetchFiles]);

  const handleLogin = async () => {
    setIsLoggingIn(true);
    setAuthNotice(null);
    setDriveError(null);
    try {
      const result = await googleSignIn();
      setUser(result.user);
      setToken(result.accessToken);
      setNeedsAuth(false);
      await fetchFiles(result.accessToken, searchQuery);
    } catch {
      setAuthNotice(
        'O login com o Google foi cancelado ou bloqueado pelo navegador. Permita pop-ups e tente novamente.',
      );
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    setUser(null);
    setToken(null);
    setFiles([]);
    setNeedsAuth(true);
    setStatusMessage(null);
    setLastExportLinks([]);
    setDriveError(null);
  };

  const handleSearchSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!token) return;
    void fetchFiles(token, searchQuery);
  };

  const executeExportToDrive = async (
    accessToken: string,
    folderId: string,
    existingJsonId?: string,
    existingBriefId?: string,
  ) => {
    setIsBusy(true);
    setDriveError(null);
    setStatusMessage(null);
    try {
      const jsonFile = await uploadTextFileToDrive(accessToken, {
        name: EXPORT_JSON_NAME,
        mimeType: 'application/json',
        content: serializeClinicContentJson(content),
        parentFolderId: folderId,
        existingFileId: existingJsonId,
      });

      const briefFile = await uploadTextFileToDrive(accessToken, {
        name: EXPORT_BRIEF_NAME,
        mimeType: 'text/markdown',
        content: buildAgentBriefMarkdown(content),
        parentFolderId: folderId,
        existingFileId: existingBriefId,
      });

      setLastExportLinks([
        { name: jsonFile.name, url: jsonFile.webViewLink },
        { name: briefFile.name, url: briefFile.webViewLink },
      ]);
      setStatusMessage(
        existingJsonId || existingBriefId
          ? `Arquivos atualizados na pasta "${EXPORT_FOLDER_NAME}" no Google Drive.`
          : `Pacote exportado com sucesso para a pasta "${EXPORT_FOLDER_NAME}" no Google Drive.`,
      );
      await fetchFiles(accessToken, searchQuery);
    } catch (err) {
      if (err instanceof DriveAuthError) {
        handleAuthExpired(err.message);
      } else {
        setDriveError(
          err instanceof Error
            ? err.message
            : 'Não foi possível exportar o pacote para o Google Drive.',
        );
      }
    } finally {
      setIsBusy(false);
    }
  };

  const handleExportClick = async () => {
    if (!token) return;
    setIsBusy(true);
    setDriveError(null);
    setStatusMessage(null);
    try {
      const folder = await findOrCreateFolder(token, EXPORT_FOLDER_NAME);
      const [existingJson, existingBrief] = await Promise.all([
        findFileInFolder(token, folder.id, EXPORT_JSON_NAME),
        findFileInFolder(token, folder.id, EXPORT_BRIEF_NAME),
      ]);

      const existingNames = [existingJson?.name, existingBrief?.name].filter(
        (item): item is string => Boolean(item),
      );

      if (existingNames.length > 0) {
        setIsBusy(false);
        setPendingConfirm({
          title: 'Atualizar arquivos existentes no Google Drive?',
          description: `Já existem arquivos com o mesmo nome na pasta "${EXPORT_FOLDER_NAME}". Deseja sobrescrever o conteúdo deles com a versão atual do site?`,
          confirmLabel: 'Confirmar atualização',
          tone: 'navy',
          items: existingNames,
          onConfirm: async () => {
            await executeExportToDrive(
              token,
              folder.id,
              existingJson?.id,
              existingBrief?.id,
            );
          },
        });
        return;
      }

      await executeExportToDrive(token, folder.id);
    } catch (err) {
      setIsBusy(false);
      if (err instanceof DriveAuthError) {
        handleAuthExpired(err.message);
      } else {
        setDriveError(
          err instanceof Error
            ? err.message
            : 'Erro ao preparar a pasta de exportação no Google Drive.',
        );
      }
    }
  };

  const handleImportFile = async (file: DriveFileItem) => {
    if (!token) return;
    setIsBusy(true);
    setDriveError(null);
    setStatusMessage(null);
    try {
      const text = await downloadDriveTextFile(token, file.id, file.mimeType);
      const parsed = parseImportedClinicContent(text, content);
      if (!parsed.ok || !parsed.content) {
        setDriveError(
          parsed.error ?? 'Não foi possível interpretar este arquivo como conteúdo do site.',
        );
        return;
      }

      onApplyImportedContent(parsed.content, file.name);
      setStatusMessage(
        `Conteúdo de "${file.name}" aplicado ao site. Role para cima para conferir as alterações ao vivo.`,
      );
    } catch (err) {
      if (err instanceof DriveAuthError) {
        handleAuthExpired(err.message);
      } else {
        setDriveError(
          err instanceof Error
            ? err.message
            : 'Não foi possível ler o arquivo selecionado do Google Drive.',
        );
      }
    } finally {
      setIsBusy(false);
    }
  };

  const handleRequestTrashFile = (file: DriveFileItem) => {
    if (!token) return;
    setPendingConfirm({
      title: 'Mover arquivo para a lixeira do Google Drive?',
      description: `Esta ação moverá "${file.name}" para a lixeira da sua conta do Google Drive.`,
      confirmLabel: 'Mover para a lixeira',
      tone: 'danger',
      items: [file.name],
      onConfirm: async () => {
        setIsBusy(true);
        setDriveError(null);
        setStatusMessage(null);
        try {
          await trashDriveFile(token, file.id);
          setStatusMessage(`"${file.name}" foi movido para a lixeira do Google Drive.`);
          await fetchFiles(token, searchQuery);
        } catch (err) {
          if (err instanceof DriveAuthError) {
            handleAuthExpired(err.message);
          } else {
            setDriveError(
              err instanceof Error
                ? err.message
                : 'Não foi possível mover o arquivo para a lixeira.',
            );
          }
        } finally {
          setIsBusy(false);
        }
      },
    });
  };

  return (
    <section
      id="google-drive"
      className="scroll-mt-24 mx-auto max-w-[1200px] border-t border-outline-soft px-4 py-12 md:px-6 md:py-[72px]"
    >
      <article className="flex flex-col gap-6 rounded-xl border border-outline-soft bg-surface-card p-6 md:gap-8 md:p-8">
        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div className="flex max-w-2xl flex-col gap-1.5">
            <span className="font-body text-label-sm text-navy-blue">
              Área da Equipe · Google Drive
            </span>
            <h2 className="font-headline text-headline-lg text-graphite-ink">
              Sincronização com Google Drive e Rede de Agentes
            </h2>
            <p className="font-body text-body-md text-graphite-muted text-pretty">
              Exporte o conteúdo estruturado da Clínica Cores para o seu Google Drive para que sua rede de agentes refine os textos e importe o JSON revisado diretamente de volta para este site.
            </p>
          </div>

          {!isCheckingAuth && !needsAuth && user && (
            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <div className="text-right">
                <p className="font-body text-label-sm text-graphite-ink">
                  {user.displayName ?? 'Conta Google conectada'}
                </p>
                {user.email && (
                  <p className="font-body text-body-sm text-graphite-muted">{user.email}</p>
                )}
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-outline-strong bg-surface-soft px-4 font-body text-label-sm text-graphite-ink transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-blue cursor-pointer"
              >
                <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Sair</span>
              </button>
            </div>
          )}
        </header>

        {importedSourceName && (
          <div className="flex flex-col justify-between gap-3 rounded-lg border border-navy-border bg-navy-tint px-4 py-3.5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5 text-navy-blue">
              <Check className="h-5 w-5 shrink-0" aria-hidden="true" />
              <p className="font-body text-body-sm text-graphite-ink">
                Conteúdo ativo carregado de{' '}
                <strong className="font-semibold">{importedSourceName}</strong>.
              </p>
            </div>
            <button
              type="button"
              onClick={onResetContent}
              className="inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 rounded-full border border-navy-border bg-surface-card px-4 font-body text-label-sm text-navy-blue transition-colors hover:bg-surface-muted cursor-pointer"
            >
              <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Restaurar textos originais</span>
            </button>
          </div>
        )}

        {isCheckingAuth ? (
          <div
            aria-live="polite"
            className="flex flex-col gap-3 rounded-lg border border-outline-soft bg-surface-soft p-6"
          >
            <div className="h-5 w-56 animate-pulse rounded bg-surface-muted" />
            <div className="h-4 w-full max-w-md animate-pulse rounded bg-surface-muted" />
            <div className="mt-2 h-11 w-48 animate-pulse rounded-full bg-surface-muted" />
          </div>
        ) : needsAuth ? (
          <div className="flex flex-col gap-5 rounded-lg border border-outline-soft bg-surface-soft p-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="flex flex-col gap-1">
                <h3 className="font-body text-title-md text-graphite-ink">
                  1. Exportação para agentes
                </h3>
                <p className="font-body text-body-sm text-graphite-muted">
                  Cria a pasta da clínica no Google Drive com o JSON estruturado e o briefing em Markdown.
                </p>
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-body text-title-md text-graphite-ink">
                  2. Leitura real do Drive
                </h3>
                <p className="font-body text-body-sm text-graphite-muted">
                  Lista e busca arquivos reais do seu Google Drive usando sua conta autenticada.
                </p>
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-body text-title-md text-graphite-ink">
                  3. Retorno ao vivo
                </h3>
                <p className="font-body text-body-sm text-graphite-muted">
                  Aplique o JSON refinado pelos seus agentes diretamente na página da Clínica Cores.
                </p>
              </div>
            </div>

            {authNotice && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-md border border-terracotta-border bg-terracotta-tint px-4 py-3 text-terracotta-red"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <p className="font-body text-body-sm">{authNotice}</p>
              </div>
            )}

            <div className="flex flex-col items-start gap-3 border-t border-outline-soft pt-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-body text-body-sm text-graphite-muted">
                Acesso solicitado apenas ao serviço <strong className="font-semibold text-graphite-ink">Google Drive</strong>, com token mantido somente em memória.
              </p>

              {/* Official Google Sign-In styled button */}
              <button
                type="button"
                disabled={isLoggingIn}
                onClick={handleLogin}
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-3 rounded-full border border-[#747775] bg-white px-5 py-2.5 font-body text-[14px] font-medium whitespace-nowrap text-[#1F1F1F] transition-colors hover:bg-[#F8FAFD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-blue focus-visible:ring-offset-2 disabled:opacity-60 cursor-pointer"
              >
                <svg
                  version="1.1"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 48 48"
                  className="h-5 w-5 shrink-0"
                  aria-hidden="true"
                >
                  <path
                    fill="#EA4335"
                    d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                  />
                  <path
                    fill="#4285F4"
                    d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                  />
                  <path
                    fill="#34A853"
                    d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                  />
                  <path fill="none" d="M0 0h48v48H0z" />
                </svg>
                <span>{isLoggingIn ? 'Conectando...' : 'Sign in with Google'}</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-5">
            {/* Toolbar: Export + Search + Refresh */}
            <div className="flex flex-col gap-3 rounded-lg border border-outline-soft bg-surface-soft p-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  disabled={isBusy}
                  onClick={handleExportClick}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-navy-blue px-5 py-2.5 font-body text-label-sm whitespace-nowrap text-on-navy-blue transition-opacity hover:opacity-90 disabled:opacity-60 cursor-pointer"
                >
                  <CloudUpload className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
                  <span>
                    {isBusy
                      ? 'Sincronizando...'
                      : 'Exportar pacote da Clínica para o Drive'}
                  </span>
                </button>

                <button
                  type="button"
                  disabled={isLoadingFiles || isBusy}
                  onClick={() => token && void fetchFiles(token, searchQuery)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-outline-strong bg-surface-card px-4 font-body text-label-sm whitespace-nowrap text-graphite-ink transition-colors hover:bg-surface-muted disabled:opacity-60 cursor-pointer"
                >
                  <RefreshCw
                    className={`h-4 w-4 shrink-0 ${isLoadingFiles ? 'animate-spin' : ''}`}
                    aria-hidden="true"
                  />
                  <span>Atualizar</span>
                </button>
              </div>

              <form
                onSubmit={handleSearchSubmit}
                className="flex w-full items-center gap-2 lg:w-auto"
              >
                <label htmlFor="drive-search-input" className="sr-only">
                  Buscar arquivos no Google Drive
                </label>
                <div className="relative flex-1 lg:w-72">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-graphite-muted"
                    aria-hidden="true"
                  />
                  <input
                    id="drive-search-input"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar arquivo no Drive..."
                    className="min-h-[44px] w-full rounded-full border border-outline-strong bg-surface-card pr-4 pl-10 font-body text-body-sm text-graphite-ink placeholder:text-graphite-muted/65 focus:border-navy-blue focus:outline-none focus:ring-2 focus:ring-navy-tint"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isLoadingFiles}
                  className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-full border border-outline-strong bg-surface-card px-4 font-body text-label-sm text-graphite-ink transition-colors hover:bg-surface-muted cursor-pointer"
                >
                  Buscar
                </button>
              </form>
            </div>

            {statusMessage && (
              <div
                role="status"
                className="flex flex-col gap-2 rounded-lg border border-navy-border bg-navy-tint px-4 py-3.5"
              >
                <div className="flex items-center gap-2 text-navy-blue">
                  <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <p className="font-body text-body-sm text-graphite-ink">{statusMessage}</p>
                </div>
                {lastExportLinks.length > 0 && (
                  <div className="flex flex-wrap items-center gap-4 pl-6">
                    {lastExportLinks.map(
                      (item) =>
                        item.url && (
                          <a
                            key={item.name}
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-body text-label-sm text-navy-blue underline-offset-4 hover:underline"
                          >
                            <span>Abrir {item.name}</span>
                            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          </a>
                        ),
                    )}
                  </div>
                )}
              </div>
            )}

            {driveError && (
              <div
                role="alert"
                className="flex flex-col justify-between gap-3 rounded-lg border border-terracotta-border bg-terracotta-tint px-4 py-3.5 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-2.5 text-terracotta-red">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <p className="font-body text-body-sm">{driveError}</p>
                </div>
                <button
                  type="button"
                  onClick={() => token && void fetchFiles(token, searchQuery)}
                  className="inline-flex min-h-[38px] shrink-0 items-center justify-center rounded-full border border-terracotta-border bg-surface-card px-4 font-body text-label-sm text-terracotta-red hover:bg-surface-muted cursor-pointer"
                >
                  Tentar novamente
                </button>
              </div>
            )}

            {/* Live Drive Files List */}
            {isLoadingFiles ? (
              <div className="flex flex-col gap-2.5" aria-label="Carregando arquivos do Google Drive">
                {[1, 2, 3].map((row) => (
                  <div
                    key={row}
                    className="flex items-center justify-between rounded-lg border border-outline-soft bg-surface-soft p-4"
                  >
                    <div className="flex flex-col gap-2">
                      <div className="h-4 w-52 animate-pulse rounded bg-surface-muted" />
                      <div className="h-3 w-36 animate-pulse rounded bg-surface-muted" />
                    </div>
                    <div className="h-9 w-28 animate-pulse rounded-full bg-surface-muted" />
                  </div>
                ))}
              </div>
            ) : files.length === 0 ? (
              <div className="rounded-lg border border-outline-soft bg-surface-soft p-8 text-center">
                <p className="font-body text-title-md text-graphite-ink">
                  Nenhum arquivo encontrado
                </p>
                <p className="mt-1 font-body text-body-sm text-graphite-muted">
                  {searchQuery.trim()
                    ? `Não encontramos arquivos com "${searchQuery.trim()}" no seu Google Drive.`
                    : 'Clique em "Exportar pacote da Clínica para o Drive" para criar os primeiros arquivos da Clínica Cores.'}
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-outline-soft rounded-lg border border-outline-soft bg-surface-soft">
                {files.map((file) => {
                  const isFolder = file.mimeType === 'application/vnd.google-apps.folder';
                  const isJson =
                    file.mimeType === 'application/json' ||
                    file.name.toLowerCase().endsWith('.json');
                  const canImport = !isFolder && isImportableJsonCandidate(file);

                  return (
                    <li
                      key={file.id}
                      className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center"
                    >
                      <div className="flex min-w-0 items-start gap-3">
                        <span
                          className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-surface-card text-navy-blue border border-outline-soft"
                          aria-hidden="true"
                        >
                          {isFolder ? (
                            <Folder className="h-4 w-4 text-warm-amber" />
                          ) : isJson ? (
                            <FileJson className="h-4 w-4 text-navy-blue" />
                          ) : (
                            <FileText className="h-4 w-4 text-graphite-muted" />
                          )}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate font-body text-label-lg text-graphite-ink">
                            {file.name}
                          </p>
                          <p className="mt-0.5 font-body text-body-sm tabular-nums text-graphite-muted">
                            {describeMimeType(file.mimeType)} · Atualizado em{' '}
                            {formatDriveDate(file.modifiedTime)}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 flex-wrap items-center gap-2">
                        {canImport && (
                          <button
                            type="button"
                            disabled={isBusy}
                            aria-label={`Aplicar conteúdo de ${file.name} no site`}
                            onClick={() => void handleImportFile(file)}
                            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-navy-border bg-navy-tint px-3.5 font-body text-label-sm whitespace-nowrap text-navy-blue transition-colors hover:bg-navy-blue hover:text-on-navy-blue disabled:opacity-60 cursor-pointer"
                          >
                            <CloudDownload className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>Aplicar no site</span>
                          </button>
                        )}

                        {file.webViewLink && (
                          <a
                            href={file.webViewLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Abrir ${file.name} no Google Drive`}
                            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-outline-soft bg-surface-card px-3.5 font-body text-label-sm whitespace-nowrap text-graphite-ink transition-colors hover:bg-surface-muted"
                          >
                            <span>Abrir</span>
                            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          </a>
                        )}

                        <button
                          type="button"
                          disabled={isBusy}
                          aria-label={`Mover ${file.name} para a lixeira`}
                          onClick={() => handleRequestTrashFile(file)}
                          className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-full border border-outline-soft bg-surface-card text-graphite-muted transition-colors hover:border-terracotta-border hover:bg-terracotta-tint hover:text-terracotta-red disabled:opacity-60 cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        )}
      </article>

      {/* Mandatory explicit user confirmation dialog before any Drive overwrite/delete */}
      {pendingConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-graphite-ink/50 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drive-confirm-title"
          onClick={() => setPendingConfirm(null)}
        >
          <div
            className="w-full max-w-md rounded-xl border border-outline-soft bg-surface-card p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <h3
              id="drive-confirm-title"
              className="font-headline text-headline-sm text-graphite-ink"
            >
              {pendingConfirm.title}
            </h3>
            <p className="mt-2 font-body text-body-sm text-graphite-muted">
              {pendingConfirm.description}
            </p>
            {pendingConfirm.items && pendingConfirm.items.length > 0 && (
              <ul className="mt-3 list-disc space-y-1 pl-5 font-body text-body-sm text-graphite-ink">
                {pendingConfirm.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}

            <div className="mt-6 flex flex-col justify-end gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={() => setPendingConfirm(null)}
                className="inline-flex min-h-[42px] items-center justify-center rounded-full border border-outline-strong bg-surface-card px-5 font-body text-label-sm text-graphite-ink transition-colors hover:bg-surface-muted cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={() => {
                  const action = pendingConfirm.onConfirm;
                  setPendingConfirm(null);
                  void action();
                }}
                className={`inline-flex min-h-[42px] items-center justify-center rounded-full px-5 font-body text-label-sm transition-opacity hover:opacity-90 cursor-pointer ${
                  pendingConfirm.tone === 'danger'
                    ? 'bg-terracotta-red text-on-terracotta-red'
                    : 'bg-navy-blue text-on-navy-blue'
                }`}
              >
                {pendingConfirm.confirmLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
