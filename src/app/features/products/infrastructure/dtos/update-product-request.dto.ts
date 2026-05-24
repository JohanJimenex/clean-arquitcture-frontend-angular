import { CreateProductRequestDto } from './create-product-request.dto';

export interface UpdateProductRequestDto extends CreateProductRequestDto {
  id: string;
}
