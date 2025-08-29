const listDriveFiles = async (driveClient, driveId) => {
  const res = await driveClient.files.list({
    q: `'${driveId}' in parents`,
    fields: "files(id, name)",
    supportsAllDrives: true,
    corpora: "allDrives",
    includeItemsFromAllDrives: true,
  });
  console.log("listDriveFiles -- END");
  console.log("res: ", res);
  return res.data.files;
};

export default listDriveFiles;
