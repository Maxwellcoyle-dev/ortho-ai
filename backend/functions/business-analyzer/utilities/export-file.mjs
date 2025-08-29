const exportFile = async (driveClient, fileId) => {
  const res = await driveClient.files.export({
    fileId: fileId,
    mimeType: "text/csv",
  });
  console.log("res: ", res);
  return res.data;
};

export default exportFile;
