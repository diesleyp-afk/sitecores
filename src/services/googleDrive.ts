export interface DriveFileItem {
  id: string;
  name: string;
  mimeType: string;
  modifiedTime?: string;
  size?: string;
  webViewLink?: string;
}

export class DriveAuthError extends Error {
  constructor(message = 'Sessão do Google Drive expirada. Faça login novamente.') {
    super(message);
    this.name = 'DriveAuthError';
  }
}

const DRIVE_API_BASE = 'https://www.googleapis.com/drive/v3';
const DRIVE_UPLOAD_BASE = 'https://www.googleapis.com/upload/drive/v3';

async function assertDriveResponse(res: Response): Promise<Response> {
  if (res.status === 401) {
    throw new DriveAuthError();
  }
  if (!res.ok) {
    let detail = `Erro ${res.status} na API do Google Drive.`;
    try {
      const data = await res.json();
      if (data?.error?.message) {
        detail = data.error.message;
      }
    } catch {
      // ignore non-JSON body
    }
    throw new Error(detail);
  }
  return res;
}

export async function listDriveFiles(
  accessToken: string,
  searchQuery = '',
  pageSize = 20,
): Promise<DriveFileItem[]> {
  const filters = ['trashed = false'];
  const sanitized = searchQuery.trim().replace(/\\/g, '\\\\').replace(/'/g, "\\'");
  if (sanitized) {
    filters.push(`name contains '${sanitized}'`);
  }

  const params = new URLSearchParams({
    q: filters.join(' and '),
    pageSize: String(pageSize),
    orderBy: 'modifiedTime desc',
    fields: 'files(id,name,mimeType,modifiedTime,size,webViewLink)',
  });

  const res = await assertDriveResponse(
    await fetch(`${DRIVE_API_BASE}/files?${params.toString()}`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    }),
  );

  const data = (await res.json()) as { files?: DriveFileItem[] };
  return data.files ?? [];
}

export async function findOrCreateFolder(
  accessToken: string,
  folderName: string,
): Promise<DriveFileItem> {
  const escaped = folderName.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
  const params = new URLSearchParams({
    q: `mimeType = 'application/vnd.google-apps.folder' and name = '${escaped}' and trashed = false`,
    pageSize: '1',
    fields: 'files(id,name,mimeType,webViewLink)',
  });

  const searchRes = await assertDriveResponse(
    await fetch(`${DRIVE_API_BASE}/files?${params.toString()}`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    }),
  );
  const searchData = (await searchRes.json()) as { files?: DriveFileItem[] };
  if (searchData.files && searchData.files.length > 0) {
    return searchData.files[0];
  }

  const createRes = await assertDriveResponse(
    await fetch(`${DRIVE_API_BASE}/files?fields=id,name,mimeType,webViewLink`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: folderName,
        mimeType: 'application/vnd.google-apps.folder',
      }),
    }),
  );

  return (await createRes.json()) as DriveFileItem;
}

export async function findFileInFolder(
  accessToken: string,
  folderId: string,
  fileName: string,
): Promise<DriveFileItem | null> {
  const escaped = fileName.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
  const params = new URLSearchParams({
    q: `'${folderId}' in parents and name = '${escaped}' and trashed = false`,
    pageSize: '1',
    fields: 'files(id,name,mimeType,modifiedTime,webViewLink)',
  });

  const res = await assertDriveResponse(
    await fetch(`${DRIVE_API_BASE}/files?${params.toString()}`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    }),
  );
  const data = (await res.json()) as { files?: DriveFileItem[] };
  return data.files?.[0] ?? null;
}

export async function uploadTextFileToDrive(
  accessToken: string,
  options: {
    name: string;
    mimeType: string;
    content: string;
    parentFolderId?: string;
    existingFileId?: string;
  },
): Promise<DriveFileItem> {
  const boundary = `clinica_cores_${Date.now()}`;
  const metadata: Record<string, unknown> = {
    name: options.name,
    mimeType: options.mimeType,
  };
  if (!options.existingFileId && options.parentFolderId) {
    metadata.parents = [options.parentFolderId];
  }

  const body = [
    `--${boundary}`,
    'Content-Type: application/json; charset=UTF-8',
    '',
    JSON.stringify(metadata),
    `--${boundary}`,
    `Content-Type: ${options.mimeType}; charset=UTF-8`,
    '',
    options.content,
    `--${boundary}--`,
  ].join('\r\n');

  const url = options.existingFileId
    ? `${DRIVE_UPLOAD_BASE}/files/${encodeURIComponent(options.existingFileId)}?uploadType=multipart&fields=id,name,mimeType,modifiedTime,webViewLink`
    : `${DRIVE_UPLOAD_BASE}/files?uploadType=multipart&fields=id,name,mimeType,modifiedTime,webViewLink`;

  const res = await assertDriveResponse(
    await fetch(url, {
      method: options.existingFileId ? 'PATCH' : 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': `multipart/related; boundary=${boundary}`,
      },
      body,
    }),
  );

  return (await res.json()) as DriveFileItem;
}

export async function downloadDriveTextFile(
  accessToken: string,
  fileId: string,
  mimeType: string,
): Promise<string> {
  const isGoogleDoc = mimeType === 'application/vnd.google-apps.document';
  const url = isGoogleDoc
    ? `${DRIVE_API_BASE}/files/${encodeURIComponent(fileId)}/export?mimeType=text/plain`
    : `${DRIVE_API_BASE}/files/${encodeURIComponent(fileId)}?alt=media`;

  const res = await assertDriveResponse(
    await fetch(url, {
      headers: { Authorization: `Bearer ${accessToken}` },
    }),
  );
  return await res.text();
}

export async function trashDriveFile(accessToken: string, fileId: string): Promise<void> {
  await assertDriveResponse(
    await fetch(`${DRIVE_API_BASE}/files/${encodeURIComponent(fileId)}`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ trashed: true }),
    }),
  );
}
