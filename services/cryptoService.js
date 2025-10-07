// Using Web Crypto API for strong encryption.
// This service is now asynchronous.

// Derives a key from a password using PBKDF2.
async function getKey(password, salt) {
  const enc = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    enc.encode(password),
    { name: 'PBKDF2' },
    false,
    ['deriveBits', 'deriveKey']
  );
  return crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt: salt,
      iterations: 100000,
      hash: 'SHA-256',
    },
    keyMaterial,
    { name: 'AES-GCM', length: 256 },
    true,
    ['encrypt', 'decrypt']
  );
}

// Encrypts text using AES-GCM.
export const encrypt = async (text, password) => {
  try {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const key = await getKey(password, salt);

    const enc = new TextEncoder();
    const encodedText = enc.encode(text);

    const ciphertext = await crypto.subtle.encrypt(
      { name: 'AES-GCM', iv: iv },
      key,
      encodedText
    );

    const saltB64 = btoa(String.fromCharCode.apply(null, salt));
    const ivB64 = btoa(String.fromCharCode.apply(null, iv));
    const cipherB64 = btoa(String.fromCharCode.apply(null, new Uint8Array(ciphertext)));

    return JSON.stringify({ salt: saltB64, iv: ivB64, data: cipherB64 });
  } catch (e) {
    console.error("Encryption failed:", e);
    throw new Error("Encryption failed");
  }
};

// Decrypts data using AES-GCM.
export const decrypt = async (encryptedData, password) => {
    try {
        const { salt: saltB64, iv: ivB64, data: cipherB64 } = JSON.parse(encryptedData);

        const salt = new Uint8Array(atob(saltB64).split('').map(c => c.charCodeAt(0)));
        const iv = new Uint8Array(atob(ivB64).split('').map(c => c.charCodeAt(0)));
        const ciphertext = new Uint8Array(atob(cipherB64).split('').map(c => c.charCodeAt(0)));
        
        const key = await getKey(password, salt);

        const decrypted = await crypto.subtle.decrypt(
            { name: 'AES-GCM', iv: iv },
            key,
            ciphertext
        );

        const dec = new TextDecoder();
        return dec.decode(decrypted);
    } catch (e) {
        console.error("Decryption failed:", e);
        throw new Error("Decryption failed. Invalid password or corrupted data.");
    }
};
