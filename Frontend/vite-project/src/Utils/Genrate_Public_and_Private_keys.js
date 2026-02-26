import CryptoJS from "crypto-js"
function arrayBufferToBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}
const GenrateKeys = async(password)=>{
    // generate public and private keys
    const keyPair = await crypto.subtle.generateKey({
         name: "RSA-OAEP",
      modulusLength: 2048,
      publicExponent: new Uint8Array([1, 0, 1]),
      hash: "SHA-256"
    },
    true,
     ["encrypt", "decrypt"]
);
// convert Binary key into text

const publicKeyBinary = await crypto.subtle.exportKey('spki',keyPair.publicKey);
console.log(publicKeyBinary);
const publicKeyBase64 = arrayBufferToBase64(publicKeyBinary);
console.log(publicKeyBase64);
const privateBinary = await crypto.subtle.exportKey("pkcs8",keyPair.privateKey);
const  privateKeyBase64 = arrayBufferToBase64(privateBinary);

// encrypt private key with password
  const encryptedPrivateKey = CryptoJS.AES.encrypt(
    privateKeyBase64,  // Private key (text format)
    password     // User ka password
  ).toString();
return {publicKeyBase64,encryptedPrivateKey};
}
export default GenrateKeys