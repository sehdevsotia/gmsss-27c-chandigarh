function extractDriveFileId(url) {
  if (!url) return null;
  const fileMatch = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (fileMatch) return fileMatch[1];
  const idMatch = url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (idMatch) return idMatch[1];
  return null;
}
function isGoogleDriveUrl(url) {
  return url.includes("drive.google.com");
}
function convertGoogleDriveUrl(url, type) {
  if (!url || !isGoogleDriveUrl(url)) return url;
  const fileId = extractDriveFileId(url);
  if (!fileId) return url;
  if (type === "pdf") {
    return `https://drive.google.com/file/d/${fileId}/preview`;
  }
  return `https://drive.google.com/uc?export=view&id=${fileId}`;
}
export {
  convertGoogleDriveUrl as c
};
