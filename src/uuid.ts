export function uuid(): string {
  const cryptoApi = globalThis.crypto;
  if (!cryptoApi || typeof cryptoApi.randomUUID !== "function") {
    throw new Error("A cryptographically secure randomUUID implementation is required.");
  }
  return cryptoApi.randomUUID();
}
