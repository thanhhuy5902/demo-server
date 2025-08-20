import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import {Product} from './entities/product.entity';
import { SupabaseService } from '../supabase/supabase.service';
import {v4 as uuidv4} from 'uuid';

@Injectable()
export class ProductService {
  constructor(private supabaseService: SupabaseService) {
  }


  productList: Product[] = [
    {
      id: '1',
      name: 'Product 1',
      description: 'Description for Product 1',
      price: 100,
      image: 'https://example.com/product1.jpg',
    },
    {
      id: '2',
      name: 'Product 2',
      description: 'Description for Product 2',
      price: 200,
      image: 'https://example.com/product2.jpg',
    },
    {
      id: '3',
      name: 'Product 3',
      description: 'Description for Product 3',
      price: 300,
      image: 'https://example.com/product3.jpg',
    },
  ]

  async getAllProducts(): Promise<Product[]> {
    const {data: dataProducts, error:errorProducts} =
      await this.supabaseService.getSupabase()
        .from('product')
        .select('*');
    if (errorProducts) {
      throw new HttpException(errorProducts.message, HttpStatus.BAD_REQUEST);
    }
    if (!dataProducts) {
      throw new HttpException('No products found', HttpStatus.NOT_FOUND);
    }

    console.log('Products fetched from Supabase:', dataProducts);

    return dataProducts as Product[];
  }

  async getAllProductsWithRPC(): Promise<Product[]>{
    const{data: dataProducts, error: errorProducts} =
    await this.supabaseService.getSupabase()
      .rpc('get_all_products_json')

    if (errorProducts){
      throw new HttpException(errorProducts.message, HttpStatus.BAD_REQUEST);
    }

    if (!dataProducts && dataProducts.length > 0) {
      throw new HttpException('No products found', HttpStatus.NOT_FOUND);
    }

    return dataProducts;
  }


  async getProductByIdWithRPC(id: string): Promise<Product>{
    const{data: product, error:productError} =
    await this.supabaseService.getSupabase()
      .rpc('get_product_by_id_json',{
        'p_id': id
      })

    if (productError) {
      throw new HttpException(productError.message, HttpStatus.BAD_REQUEST);
    }

    if (!product) {
      throw new HttpException('Not Found', HttpStatus.NOT_FOUND);
    }

    return product as Product;
  }


  //paginate
  getAllProductsWithPagination(page: number, limit: number): Product[] {
    const start = (page - 1) * limit;
    const end = start + limit;
    return this.productList.slice(start, end);
  }

  async getProductById(id: string): Promise<Product> {
    const {data:product, error: productError} =
    await this.supabaseService.getSupabase()
      .from('product')
      .select('*')
      .eq('id', id)
      .single();
    if (productError) {
      throw new HttpException(productError.message, HttpStatus.BAD_REQUEST);
    }
    if (!product) {
      throw new HttpException('Not Found', HttpStatus.NOT_FOUND);
    }
    return product
  }

 async addProduct(createProductDto: CreateProductDto) : Promise<Product[]> {

    let newProduct:Product = {
      id: uuidv4(),
      name: createProductDto.name,
      description: createProductDto.description,
      price: createProductDto.price,
      image: createProductDto.image,
    }
    console.log(newProduct);
    const { data:addProduct, error: addProductError} =
    await this.supabaseService.getSupabase()
      .from('product')
      .insert(newProduct)
      .select()


    if (addProductError) {
      throw new HttpException(addProductError.message, HttpStatus.BAD_REQUEST);
      }
    if (!addProduct) {
      throw new HttpException('No product added', HttpStatus.NOT_FOUND);
      }
    console.log('Product added to Supabase:', addProduct);

    return  this.getAllProducts() ;

  }




 async updateProduct(id: string, updateProductDto: UpdateProductDto): Promise<Product[]> {
    // let oldProduct = await this.getProductById(id)
    // if (!oldProduct) {
    //   throw new HttpException('Product not found', HttpStatus.NOT_FOUND);
    // }
    // let newProduct: Product = {
    //   id: oldProduct.id,
    //   name: updateProductDto.name || oldProduct.name,
    //   description: updateProductDto.description || oldProduct.description,
    //   price: updateProductDto.price || oldProduct.price,
    //   image: updateProductDto.image || oldProduct.image,
    // }

    const {data:updateProduct, error: updateProductError}=
    await this.supabaseService.getSupabase()
      .from('product')
      .update(updateProductDto)
      .eq('id', id)
      .select()
      .single()

   console.log(updateProductError)
    if (updateProductError) {
      throw new HttpException(updateProductError.message, HttpStatus.BAD_REQUEST);
    }
    if (!updateProduct) {
      throw new HttpException('No product updated', HttpStatus.NOT_FOUND);
    }
    return this.getAllProducts();
  }


  async deleteProduct(id: string): Promise<Product[]> {

    const product = await this.getProductById(id);
    if (!product) {
      throw new HttpException('Product not found', HttpStatus.NOT_FOUND);
    }
    const {error: deleteProductError} =
    await this.supabaseService.getSupabase()
      .from('product')
      .delete()
      .eq('id', id)
    if (deleteProductError) {
      throw new HttpException(deleteProductError.message, HttpStatus.BAD_REQUEST);
    }
    return this.getAllProducts();
  }


  //firebase admin to verify token


}
