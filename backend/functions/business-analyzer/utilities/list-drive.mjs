const listFolders = async (driveClient) => {
  const res = await driveClient.drives.list({ pageSize: 100 });
  console.log("res: ", res);
  const drives = res.data.drives.filter((drive) =>
    drive.name.includes("AI Agents")
  );

  return drives;
};

export default listFolders;
