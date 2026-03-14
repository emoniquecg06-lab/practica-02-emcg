import {
  Controller, Get, Post, Put, Delete,
  Param, Body, ParseIntPipe, NotFoundException
} from '@nestjs/common';
import { CategoriasService } from './categorias.service';
import { Categoria } from './models/categoria';

@Controller('categorias')
export class CategoriasController {
  constructor(private readonly categoriasService: CategoriasService) {}

  @Get()
  obtenerTodas() {
    return this.categoriasService.obtenerTodas();
  }

  @Get(':id')
  obtenerPorId(@Param('id', ParseIntPipe) id: number) {
    const categoria = this.categoriasService.obtenerPorId(id);
    if (!categoria) throw new NotFoundException(`Categoría ${id} no encontrada`);
    return categoria;
  }

  @Post()
  crear(@Body() categoria: Categoria) {
    return this.categoriasService.crear(categoria);
  }

  @Put(':id')
  actualizar(@Param('id', ParseIntPipe) id: number, @Body() categoria: Categoria) {
    const actualizada = this.categoriasService.actualizar(id, categoria);
    if (!actualizada) throw new NotFoundException(`Categoría ${id} no encontrada`);
    return actualizada;
  }

  @Delete(':id')
  eliminar(@Param('id', ParseIntPipe) id: number) {
    const eliminada = this.categoriasService.eliminar(id);
    if (!eliminada) throw new NotFoundException(`Categoría ${id} no encontrada`);
    return { message: `Categoría ${id} eliminada correctamente` };
  }
}