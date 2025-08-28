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

const businessAnalyzerUrl =
  "https://ghlz5jvcudzei43e6nwosjsx2i0eniei.lambda-url.us-west-2.on.aws/";

export const lambdaHandler = async (event, context) => {
  console.log(event);

  const pathParams = event.pathParameters || {};
  const param = pathParams.param;

  let agentResponse = null;

  switch (param) {
    case "business-analyzer":
      const businessAnalyzerResponse = await fetch(businessAnalyzerUrl, {
        method: "POST",
        body: JSON.stringify({
          message: "hello world from the ortho ai api",
        }),
      });
      const businessAnalyzerData = await businessAnalyzerResponse.json();
      console.log(businessAnalyzerData);
      agentResponse = businessAnalyzerData;
      break;
    default:
      break;
  }

  const response = {
    statusCode: 200,
    body: JSON.stringify({
      message: agentResponse.message,
    }),
  };

  return response;
};
