import CryptoJS from "crypto-js";

// Function to convert base64 to ArrayBuffer (needed for importing the key)
function base64ToArrayBuffer(base64) {
  const binaryString = atob(base64);
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes.buffer;
}

// Function to decrypt and import the private key
async function decryptAndImportPrivateKey(encryptedPrivateKey, password) {
  try {
    // Decrypt the private key using CryptoJS
    const decryptedBytes = CryptoJS.AES.decrypt(encryptedPrivateKey, password);
    
    // Convert decrypted data to string
    const privateKeyBase64 = decryptedBytes.toString(CryptoJS.enc.Utf8);
    
    if (!privateKeyBase64) {
      throw new Error("Incorrect password or corrupted data");
    }
    
    // Convert base64 to ArrayBuffer
    const privateKeyBinary = base64ToArrayBuffer(privateKeyBase64);
    
    // Import the private key for use with Web Crypto API
    const privateKey = await crypto.subtle.importKey(
      "pkcs8",
      privateKeyBinary,
      {
        name: "RSA-OAEP",
        hash: "SHA-256"
      },
      true,
      ["decrypt"]
    );
    
    return privateKey;
  } catch (error) {
    console.error("Decryption failed:", error);
    throw new Error("Failed to decrypt private key. Check your password.");
  }
}

export default decryptAndImportPrivateKey;