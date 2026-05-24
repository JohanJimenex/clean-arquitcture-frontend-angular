import { Observable } from 'rxjs';

import { Product } from '../entities/product.entity';

export interface ProductFilters {
  search?: string;
  category?: string;
}

export interface CreateProductPayload {
  name: string;
  description: string;
  price: number;
  category: string;
  featured: boolean;
}

export interface UpdateProductPayload extends CreateProductPayload {
  id: string;
}

export abstract class ProductRepository {
  public abstract getAll(filters?: ProductFilters): Observable<Product[]>;
  public abstract getById(id: string): Observable<Product | undefined>;
  public abstract create(payload: CreateProductPayload): Observable<Product>;
  public abstract update(payload: UpdateProductPayload): Observable<Product>;
}
