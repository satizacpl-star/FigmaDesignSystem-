export const auditComponents = async () => {
  // TODO: implement component audits (naming, variant properties, missing vars)
  return { issues: [] as Array<{ nodeId: string; message: string }> };
};
