// import CryptoJS from "crypto-js";
// async function SendMsg(public_key, messageText){

    
//     const userBPublicKeyBase64 = public_key;
// // convert public_key string into Binary
//     const userBPublicKeyArrayBuffer = base64ToArrayBuffer(userBPublicKeyBase64);

//       const userBPublicKey = await crypto.subtle.importKey(
//     "spki",
//     userBPublicKeyArrayBuffer,
//     {
//       name: "RSA-OAEP",
//       hash: "SHA-256"
//     },
//     true,
//     ["encrypt"]
//   );
// //   genrate session key 
//     const sessionKey = await crypto.subtle.generateKey(
//     { name: "AES-GCM", length: 256 },
//     true,
//     ["encrypt", "decrypt"]
//   );
// //   msg ko encypte karo  AES se
//   const iv =  crypto.getRandomValues(new Uint8Array(12)); // Random IV
//    const encryptedMessage = await crypto.subtle.encrypt(
//     { name: "AES-GCM", iv: iv },
//     sessionKey,
//     new TextEncoder().encode(messageText)
//   );
// //   Aes key ko userB ki publick key se encrypt 
//     const exportedSessionKey = await crypto.subtle.exportKey("raw", sessionKey);
//   const encryptedSessionKey = await crypto.subtle.encrypt(
//     { name: "RSA-OAEP" },
//     userBPublicKey,
//     exportedSessionKey
//   );

//    const encryptedMessageBase64 = arrayBufferToBase64(encryptedMessage);
//   const encryptedSessionKeyBase64 = arrayBufferToBase64(encryptedSessionKey);
//   const ivBase64 = arrayBufferToBase64(iv);
// }

// export default SendMsg;
import CryptoJS from "crypto-js";

function base64ToArrayBuffer(base64) {
  const binaryString = atob(base64);
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes.buffer;
}

function arrayBufferToBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

async function SendMsg(public_key, messageText) {
  try {
    // 1. User B ka public key import karo
    const userBPublicKeyBase64 = public_key;
    const userBPublicKeyArrayBuffer = base64ToArrayBuffer(userBPublicKeyBase64);

    const userBPublicKey = await crypto.subtle.importKey(
      "spki",
      userBPublicKeyArrayBuffer,
      {
        name: "RSA-OAEP",
        hash: "SHA-256"
      },
      true,
      ["encrypt"]
    );

    // 2. Random AES session key generate karo
    const sessionKey = await crypto.subtle.generateKey(
      { name: "AES-GCM", length: 256 },
      true,
      ["encrypt", "decrypt"]
    );

    // 3. Random IV generate karo
    const iv = crypto.getRandomValues(new Uint8Array(12));

    // 4. Message ko AES se encrypt karo
    const encryptedMessage = await crypto.subtle.encrypt(
      { 
        name: "AES-GCM", 
        iv: iv,
        tagLength: 128  // Explicitly define tag length
      },
      sessionKey,
      new TextEncoder().encode(messageText)
    );

    // 5. AES session key ko RSA se encrypt karo
    const exportedSessionKey = await crypto.subtle.exportKey("raw", sessionKey);
    const encryptedSessionKey = await crypto.subtle.encrypt(
      { name: "RSA-OAEP" },
      userBPublicKey,
      exportedSessionKey
    );

    // 6. Sab kuch base64 mein convert karo
    const encryptedMessageBase64 = arrayBufferToBase64(encryptedMessage);
    const encryptedSessionKeyBase64 = arrayBufferToArrayBuffer(encryptedSessionKey);
    const ivBase64 = arrayBufferToBase64(iv);

    // 7. Final package banao
    const encryptedPackage = {
      encryptedMessage: encryptedMessageBase64,
      encryptedSessionKey: encryptedSessionKeyBase64,
      iv: ivBase64,
      algorithm: "AES-GCM-256-RSA-OAEP-2048",
      timestamp: new Date().toISOString()
    };

    return encryptedPackage;

  } catch (error) {
    console.error("Encryption failed:", error);
    throw new Error("Failed to encrypt message");
  }
}

export default SendMsg;