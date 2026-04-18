/**
 * Google Drive URL conversion utilities.
 * Converts sharing/view URLs to direct embed/download URLs.
 */

/** Extract FILE_ID from any Google Drive URL format */
function extractDriveFileId(url: string): string | null {
  if (!url) return null;

  // Format: /file/d/{FILE_ID}/
  const fileMatch = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (fileMatch) return fileMatch[1];

  // Format: open?id={FILE_ID} or uc?id={FILE_ID} or uc?export=...&id={FILE_ID}
  const idMatch = url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (idMatch) return idMatch[1];

  return null;
}

/** Returns true if the URL is a Google Drive URL */
function isGoogleDriveUrl(url: string): boolean {
  return url.includes("drive.google.com");
}

/**
 * Convert a Google Drive URL to a web-compatible direct URL.
 * - 'image': returns a direct view URL suitable for <img> tags
 * - 'pdf': returns a Google Drive preview embed URL for iframes
 * - 'auto': returns the view URL (best for images/general files)
 *
 * Non-Google Drive URLs are returned unchanged.
 */
export function convertGoogleDriveUrl(
  url: string,
  type: "image" | "pdf" | "auto",
): string {
  if (!url || !isGoogleDriveUrl(url)) return url;

  const fileId = extractDriveFileId(url);
  if (!fileId) return url;

  if (type === "pdf") {
    return `https://drive.google.com/file/d/${fileId}/preview`;
  }

  // 'image' and 'auto' both use uc?export=view for direct serving
  return `https://drive.google.com/uc?export=view&id=${fileId}`;
}

/**
 * Get a direct download URL for any Google Drive file.
 * Non-Google Drive URLs are returned unchanged.
 */
export function getGoogleDriveDownloadUrl(url: string): string {
  if (!url || !isGoogleDriveUrl(url)) return url;

  const fileId = extractDriveFileId(url);
  if (!fileId) return url;

  return `https://drive.google.com/uc?export=download&id=${fileId}`;
}

/**
 * Get a view/embed URL for Google Drive (for Read Online use).
 * Returns a file/d/ID/view URL which opens the Drive viewer.
 */
export function getGoogleDriveViewUrl(url: string): string {
  if (!url || !isGoogleDriveUrl(url)) return url;

  const fileId = extractDriveFileId(url);
  if (!fileId) return url;

  return `https://drive.google.com/file/d/${fileId}/view`;
}
