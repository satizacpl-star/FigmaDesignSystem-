export const getSelectionSummary = () => {
  const nodes = figma.currentPage.selection;
  return {
    count: nodes.length,
    types: Array.from(new Set(nodes.map((n) => n.type))),
  };
};
