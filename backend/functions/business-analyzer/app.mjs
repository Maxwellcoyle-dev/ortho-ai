/**
 *
 * Event doc: https://docs.aws.amazon.com/apigateway/latest/developerguide/set-up-lambda-proxy-integrations.html#api-gateway-simple-proxy-for-lambda-input-format
 * @param {Object} event - API Gateway Lambda Proxy Input Format
 *
 * Context doc: https://docs.aws.amazon.com/lambda/latest/dg/nodejs-prog-model-context.html
 * @param {Object} context
 *
 * Return doc: https://docs.aws.amazon.com/apigateway/latest/developerguide/set-up-lambda-proxy-integrations.html
 * @returns {Object} object - API Gateway Lambda Proxy Output Format
 *
 */

import getDriveClient from "./utilities/google-auth.mjs";
import exportFile from "./utilities/export-file.mjs";

// const agentDriveId = "0AFTUOE02AsndUk9PVA";
const fileId = "1pf4eiwfogkQLPi8iD2EtOmhO1iRmfFzAHdfkjRGLlY8";

export const lambdaHandler = async (event, context) => {
  console.log("Business Analyzer -- START");
  console.log("event: ", event);
  const driveClient = await getDriveClient();

  const file = await exportFile(driveClient, fileId);
  console.log("file: ", file);

  const response = {
    statusCode: 200,
    body: JSON.stringify({
      message: "hello world from the business analyzer",
    }),
  };

  return response;
};
