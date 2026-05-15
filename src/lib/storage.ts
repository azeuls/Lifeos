type StoredValue = { value: string } | null;

const PREFIX = 'circle:v1:';

function key(k: string): string {
  return k.startsWith(PREFIX) ? k : `${PREFIX}${k}`;
}

export const storage = {
  async get(k: string): Promise<StoredValue> {
    try {
      const v = localStorage.getItem(key(k));
      return v === null ? null : { value: v };
    } catch {
      return null;
    }
  },
  async set(k: string, value: string): Promise<void> {
    try {
      localStorage.setItem(key(k), value);
    } catch (e) {
      console.error('storage.set failed', e);
    }
  },
  async remove(k: string): Promise<void> {
    try {
      localStorage.removeItem(key(k));
    } catch {
      /* ignore */
    }
  },
};
