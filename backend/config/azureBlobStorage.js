const { BlobServiceClient } = require("@azure/storage-blob");
const fs = require('fs').promises;
const path = require('path');

const connectionString = process.env.AZURE_STORAGE_CONNECTION_STRING;
const containerName = process.env.AZURE_STORAGE_CONTAINER || "property-images";

let blobServiceClient;
let containerClient;

if (connectionString) {
  blobServiceClient = BlobServiceClient.fromConnectionString(connectionString);
  containerClient = blobServiceClient.getContainerClient(containerName);
} else {
  console.warn("WARNING: AZURE_STORAGE_CONNECTION_STRING is not set. Falling back to local disk storage for images.");
}

async function uploadToBlob(fileBuffer, originalName) {
  const fileName = `${Date.now()}-${originalName.replace(/\s+/g, '-')}`;

  // If Azure is configured, use Blob Storage
  if (containerClient) {
    await containerClient.createIfNotExists({ access: 'blob' });
    const blockBlobClient = containerClient.getBlockBlobClient(fileName);
    await blockBlobClient.uploadData(fileBuffer, {
      blobHTTPHeaders: { blobContentType: getContentType(originalName) }
    });
    return blockBlobClient.url;
  } 
  
  // FALLBACK: Save to local disk
  const uploadDir = path.join(__dirname, '..', 'uploads');
  // Ensure directory exists
  try { await fs.access(uploadDir); } catch { await fs.mkdir(uploadDir, { recursive: true }); }
  
  const filePath = path.join(uploadDir, fileName);
  await fs.writeFile(filePath, fileBuffer);
  
  // Return a local URL (assuming backend is running on PORT 5000)
  return `http://localhost:${process.env.PORT || 5000}/uploads/${fileName}`;
}

function getContentType(fileName) {
  const ext = fileName.split('.').pop().toLowerCase();
  switch (ext) {
    case 'png': return 'image/png';
    case 'webp': return 'image/webp';
    case 'jpeg':
    case 'jpg': return 'image/jpeg';
    case 'gif': return 'image/gif';
    default: return 'application/octet-stream';
  }
}

module.exports = {
  uploadToBlob
};
