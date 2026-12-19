export const PROJECT_FILE_LIMIT = 8;
export const PROJECT_FILE_TOTAL_BYTES = 20 * 1024 * 1024;

export function mergeProjectFiles(current: File[], incoming: File[]) {
  const files = [...current];
  let totalBytes = files.reduce((total, file) => total + file.size, 0);
  let rejected = false;

  for (const file of incoming) {
    if (files.length >= PROJECT_FILE_LIMIT || file.size > PROJECT_FILE_TOTAL_BYTES || totalBytes + file.size > PROJECT_FILE_TOTAL_BYTES) {
      rejected = true;
      continue;
    }
    files.push(file);
    totalBytes += file.size;
  }

  return { files, rejected };
}
