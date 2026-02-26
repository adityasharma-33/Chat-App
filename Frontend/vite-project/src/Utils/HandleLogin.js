import CryptoJS from "crypto-js"; 

function base64ToArrayBuffer(base64) {
  // Step 1: Base64 string ko binary string mein convert karo
  const binaryString = atob(base64);
  
  // Step 2: Binary string ko bytes array mein convert karo
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  
  // Step 3: Bytes array ko ArrayBuffer mein convert karo
  return bytes.buffer;
}

async function handleLogin(){

    const data = null;
    // extact private key from Database
    const encryptedPrivateKey = data.encryptedPrivateKey;
    // decrypt with password 
 // Step 2: Password se decrypt karo
  const privateKeyBase64 = CryptoJS.AES.decrypt(
    encryptedPrivateKey,
    password
  ).toString(CryptoJS.enc.Utf8);

  if(!privateKeyBase64){
    throw new Error("Wrong password");
  }

    const privateKeyArrayBuffer = base64ToArrayBuffer(privateKeyBase64);

    const privateKey = await crypto.subtle.importKey(
    "pkcs8",            // Format
    privateKeyArrayBuffer, // Binary data
    {                   // Algorithm details
      name: "RSA-OAEP",
      hash: "SHA-256"
    },
    true,               // Extractable
    ["decrypt", "sign"] // Key kya kar sakti hai
  );


//   store in local storage -->
localStorage.setItem("privateKey",privateKey);

}
export default handleLogin;