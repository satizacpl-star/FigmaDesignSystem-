export const getFileMeta = () => {
  return {
    fileKey: figma.fileKey ?? null,
    pageName: figma.currentPage.name,
  };
};
