const DB_NAME = "bearinforcurso";
const DB_VERSION = 1;
const STORE_NAME = "records";
const memoryStore = new Map();
let databasePromise;

function openDatabase() {
  if (!("indexedDB" in globalThis)) return Promise.resolve(null);
  if (!databasePromise) {
    databasePromise = new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        if (!request.result.objectStoreNames.contains(STORE_NAME)) {
          request.result.createObjectStore(STORE_NAME, { keyPath: "key" });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error ?? new Error("Não foi possível abrir o armazenamento local."));
      request.onblocked = () => reject(new Error("O armazenamento local está ocupado por outra aba."));
    });
  }
  return databasePromise;
}

function requestResult(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("Falha ao acessar o armazenamento local."));
  });
}

async function withStore(mode, callback) {
  const database = await openDatabase();
  if (!database) return callback(null);
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(STORE_NAME, mode);
    const store = transaction.objectStore(STORE_NAME);
    let result;
    try {
      result = callback(store);
    } catch (error) {
      transaction.abort();
      reject(error);
      return;
    }
    transaction.oncomplete = () => resolve(result);
    transaction.onerror = () => reject(transaction.error ?? new Error("Falha ao gravar os dados locais."));
    transaction.onabort = () => reject(transaction.error ?? new Error("A gravação local foi cancelada."));
  });
}

export const storage = Object.freeze({
  async get(key) {
    if (!key) throw new TypeError("A chave de armazenamento é obrigatória.");
    return withStore("readonly", async (store) => {
      if (!store) return memoryStore.get(key)?.value;
      const row = await requestResult(store.get(key));
      return row?.value;
    });
  },
  async set(key, value) {
    if (!key) throw new TypeError("A chave de armazenamento é obrigatória.");
    const updatedAt = new Date().toISOString();
    return withStore("readwrite", (store) => {
      if (!store) {
        memoryStore.set(key, { value, updatedAt });
        return value;
      }
      store.put({ key, value, updatedAt });
      return value;
    });
  },
  async remove(key) {
    if (!key) throw new TypeError("A chave de armazenamento é obrigatória.");
    return withStore("readwrite", (store) => store ? store.delete(key) : memoryStore.delete(key));
  },
  async clear() {
    return withStore("readwrite", (store) => store ? store.clear() : memoryStore.clear());
  },
  async has(key) {
    return (await this.get(key)) !== undefined;
  },
  async transaction(callback) {
    if (typeof callback !== "function") throw new TypeError("A transação precisa receber uma função.");
    return withStore("readwrite", (store) => {
      const operations = {
        get: async (key) => store ? (await requestResult(store.get(key)))?.value : memoryStore.get(key)?.value,
        set: (key, value) => store ? store.put({ key, value, updatedAt: new Date().toISOString() }) : memoryStore.set(key, { value, updatedAt: new Date().toISOString() }),
        remove: (key) => store ? store.delete(key) : memoryStore.delete(key),
        clear: () => store ? store.clear() : memoryStore.clear(),
      };
      return callback(operations);
    });
  },
});

export const preferences = Object.freeze({
  get(key, fallback = null) {
    try {
      const value = localStorage.getItem(`bearinforcurso:${key}`);
      return value === null ? fallback : JSON.parse(value);
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(`bearinforcurso:${key}`, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  },
  remove(key) {
    try {
      localStorage.removeItem(`bearinforcurso:${key}`);
    } catch {
      return;
    }
  },
});
