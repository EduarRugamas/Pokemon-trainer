import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LocalstorageService {

  private readonly storageKey = 'profile_trainer';

  constructor() { }

  guardar<T>(key: string, value: T): void {
    localStorage.setItem(key, JSON.stringify(value));
  }

  obtener<T>(key: string): T | null {
    const value = localStorage.getItem(key);

    if (!value) {
      return null;
    }

    try {
      return JSON.parse(value) as T;
    } catch (error) {
      console.error(`No se pudo leer la clave "${key}"`, error);
      return null;
    }
  }

    actualizar<T extends object>(key: string, changes: Partial<T>): void {


    const current = this.obtener<T>(key);


    if (!current) {
      console.warn(`No existe información almacenada para la clave "${key}"`);
      return;
    }

    const updated = {
      ...current,
      ...changes
    };


    this.guardar(key, updated);

  }

  eliminar(key: string): void {
    localStorage.removeItem(key);
  }

  existe(key: string): boolean {
    return localStorage.getItem(key) !== null;
  }

  limpiar(): void {
    localStorage.clear();
  }
}
