import * as fs from 'fs';
import * as path from 'path';

const FILE = path.resolve(__dirname, '../../.data/shared-state.json');

/**
 * Stockage clé/valeur persistant sur disque.
 * Un scénario écrit (ex: token), un autre lit (ex: update booking).
 */
export class SharedState {
  private static readAll(): Record<string, string> {
    try {
      return JSON.parse(fs.readFileSync(FILE, 'utf-8'));
    } catch {
      return {};
    }
  }

  static set(key: string, value: string | number): void {
    fs.mkdirSync(path.dirname(FILE), { recursive: true });
    fs.writeFileSync(FILE, JSON.stringify({ ...this.readAll(), [key]: String(value) }, null, 2));
  }

  static get(key: string): string {
    const value = this.readAll()[key];
    if (!value) {
      throw new Error(`"${key}" introuvable dans le shared state. Le scénario producteur a-t-il été exécuté ?`);
    }
    return value;
  }

  static remove(key: string): void {
    const data = this.readAll();
    delete data[key];
    fs.mkdirSync(path.dirname(FILE), { recursive: true });
    fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
  }

  static clear(): void {
    fs.rmSync(FILE, { force: true });
  }
}
