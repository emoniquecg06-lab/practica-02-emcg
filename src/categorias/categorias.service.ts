import { Injectable } from '@nestjs/common';
import { Categoria } from './models/categoria';

@Injectable()
export class CategoriasService {
  private categorias: Categoria[] = [];

  crear(categoria: Categoria): Categoria {
    this.categorias.push(categoria);
    return categoria;
  }

  obtenerTodas(): Categoria[] {
    return this.categorias;
  }

  obtenerPorId(id: number): Categoria | undefined {
    return this.categorias.find(c => c.id === id);
  }

  actualizar(id: number, categoria: Categoria): Categoria | null {
    const index = this.categorias.findIndex(c => c.id === id);
    if (index !== -1) {
      this.categorias[index] = { ...categoria, id }; // asegura que el id no cambie
      return this.categorias[index];
    }
    return null;
  }

  eliminar(id: number): boolean {
    const index = this.categorias.findIndex(c => c.id === id);
    if (index !== -1) {
      this.categorias.splice(index, 1);
      return true;
    }
    return false;
  }
}