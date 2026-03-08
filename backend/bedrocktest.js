const {
  BedrockRuntimeClient,
  InvokeModelCommand
} = require("@aws-sdk/client-bedrock-runtime");

const client = new BedrockRuntimeClient({
  region: "us-east-1"
});

async function testBedrock() {

  const prompt = "Explain artificial intelligence in one sentence.";

  const command = new InvokeModelCommand({
    modelId: "amazon.nova-pro-v1:0",
    contentType: "application/json",
    accept: "application/json",
    body: JSON.stringify({
      messages: [
        {
          role: "user",
          content: [
            { text: prompt }
          ]
        }
      ]
    })
  });

  try {

    const response = await client.send(command);

    const result = new TextDecoder().decode(response.body);

    console.log("Bedrock Response:\n");
    console.log(result);

  } catch (error) {

    console.error("Bedrock Error:");
    console.error(error);

  }

}

testBedrock();