// google-auth.mjs
import { google } from "googleapis";
import {
  SecretsManagerClient,
  GetSecretValueCommand,
} from "@aws-sdk/client-secrets-manager";

const sm = new SecretsManagerClient({});

const getDriveClient = async ({
  secretId = process.env.GDRIVE_SA_SECRET_ID ?? "gdrive-sa-key",
  scopes = ["https://www.googleapis.com/auth/drive.readonly"],
} = {}) => {
  const { SecretString } = await sm.send(
    new GetSecretValueCommand({ SecretId: secretId })
  );
  console.log("Google Auth -- START");
  console.log("secretId: ", secretId);
  console.log("SecretString: ", SecretString);
  if (!SecretString) throw new Error("Secret has no SecretString");

  // Handle either raw SA JSON or { [secretId]: "<stringified sa json>" }
  let key;
  const parsed = JSON.parse(SecretString);
  key = parsed[secretId] ? JSON.parse(parsed[secretId]) : parsed;

  const jwt = new google.auth.JWT({
    email: key.client_email,
    key: key.private_key,
    scopes,
  });
  await jwt.authorize();

  console.log("Google Auth -- END");
  console.log("jwt: ", jwt);

  return google.drive({ version: "v3", auth: jwt });
};

export default getDriveClient;
