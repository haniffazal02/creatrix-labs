const { S3Client, GetObjectCommand } = require("@aws-sdk/client-s3");

const s3 = new S3Client({
  region: "us-east-1"
});

async function loadRepo(fileName) {

  const command = new GetObjectCommand({
    Bucket: "creatrix-intelligence-repo",
    Key: fileName
  });

  const response = await s3.send(command);

  const repoString = await response.Body.transformToString();

  return JSON.parse(repoString);
}

module.exports = loadRepo;