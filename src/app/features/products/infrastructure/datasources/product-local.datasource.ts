import { Injectable, signal } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

import { CreateProductRequestDto } from '../dtos/create-product-request.dto';
import { ProductResponseDto } from '../dtos/product-response.dto';
import { UpdateProductRequestDto } from '../dtos/update-product-request.dto';

@Injectable()
export class ProductLocalDatasource {
  private readonly products = signal<ProductResponseDto[]>([
    {
      id: 'prd-001',
      name: 'Aurora Chair',
      description: 'Silla ergonómica para espacios de trabajo con estética cálida.',
      price: 240,
      category: 'Furniture',
      featured: true
    },
    {
      id: 'prd-002',
      name: 'Atlas Lamp',
      description: 'Lámpara modular para escritorios creativos.',
      price: 120,
      category: 'Lighting',
      featured: false
    },
    {
      id: 'prd-003',
      name: 'Drift Shelf',
      description: 'Estante flotante con acabado mate y diseño minimalista.',
      price: 180,
      category: 'Storage',
      featured: true
    }
  ]);

  public getAll(search = '', category = ''): Observable<ProductResponseDto[]> {
    const normalizedSearch = search.trim().toLowerCase();
    const normalizedCategory = category.trim().toLowerCase();

    return of(
      this.products().filter((product) => {
        const matchesSearch = !normalizedSearch
          || product.name.toLowerCase().includes(normalizedSearch)
          || product.description.toLowerCase().includes(normalizedSearch);
        const matchesCategory = !normalizedCategory || product.category.toLowerCase() === normalizedCategory;

        return matchesSearch && matchesCategory;
      })
    ).pipe(delay(180));
  }

  public getById(id: string): Observable<ProductResponseDto | undefined> {
    return of(this.products().find((product) => product.id === id)).pipe(delay(120));
  }

  public create(payload: CreateProductRequestDto): Observable<ProductResponseDto> {
    const created: ProductResponseDto = {
      id: `prd-${Date.now()}`,
      ...payload
    };

    this.products.update((items) => [created, ...items]);

    return of(created).pipe(delay(140));
  }

  public update(payload: UpdateProductRequestDto): Observable<ProductResponseDto> {
    const updated: ProductResponseDto = { ...payload };

    this.products.update((items) => items.map((item) => item.id === payload.id ? updated : item));

    return of(updated).pipe(delay(140));
  }
}
