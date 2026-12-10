import { Injectable } from '@angular/core';

/**
 * Controla o acesso ao Clube da Luta.
 * A chave é gerada e trocada a cada 15 dias pelo bot, que a publica nos grupos. O site não
 * guarda chave nenhuma: pergunta ao bot se a chave digitada é válida.
 */
const VERIFY_URL = '/bot/public/clube/verify';
const STORAGE_KEY = 'clube-luta-token';

export type UnlockResult = 'ok' | 'invalid' | 'rate-limited' | 'unavailable';

@Injectable({ providedIn: 'root' })
export class ClubeLutaService {
  /** Chave salva neste navegador (pode estar vencida: use `hasValidAccess` para conferir). */
  storedToken(): string | null {
    try {
      return typeof localStorage === 'undefined' ? null : localStorage.getItem(STORAGE_KEY);
    } catch {
      return null;
    }
  }

  /** Confere a chave salva com o bot. Chave vencida/trocada (ou bot fora do ar) = sem acesso. */
  async hasValidAccess(): Promise<boolean> {
    const token = this.storedToken();
    if (!token) {
      return false;
    }

    const result = await this.verify(token);
    if (result === 'invalid') {
      this.lock();
    }
    return result === 'ok';
  }

  async unlock(key: string): Promise<UnlockResult> {
    const token = key.trim();
    const result = await this.verify(token);

    if (result === 'ok') {
      try {
        localStorage.setItem(STORAGE_KEY, token);
      } catch {
        /* storage indisponível: o acesso vale só até recarregar */
      }
    }
    return result;
  }

  lock(): void {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* noop */
    }
  }

  private async verify(token: string): Promise<UnlockResult> {
    try {
      const response = await fetch(VERIFY_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token }),
      });

      if (response.status === 429) {
        return 'rate-limited';
      }
      if (!response.ok && response.status !== 400) {
        return 'unavailable';
      }

      const data = (await response.json()) as { valid?: boolean };
      return data.valid ? 'ok' : 'invalid';
    } catch {
      return 'unavailable';
    }
  }
}
