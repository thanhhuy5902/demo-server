import { Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import {Product} from './entities/product.entity';

@Injectable()
export class ProductService {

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

  getAllProducts(): Product[]{
    return this.productList;
  }

  //paginate
  getAllProductsWithPagination(page: number, limit: number): Product[] {
    const start = (page - 1) * limit;
    const end = start + limit;
    return this.productList.slice(start, end);
  }

  getProductById(id: string): Product {
    const product = this.productList.find(
      product => product.id === id);
    if (!product) {
      throw new Error(`Product with id ${id} not found`);
    }
    return product;
  }

  addProduct(createProductDto: CreateProductDto) : Product[] {

    let newProduct:Product = {
      id: createProductDto.id,
      name: createProductDto.name,
      description: createProductDto.description,
      price: createProductDto.price,
      image: createProductDto.image,
    }
    this.productList.push(newProduct);
    return this.getAllProducts()

  }

  updateProduct(id: string, updateProductDto: UpdateProductDto): Product {
    const productIndex = this.productList.findIndex(product => product.id === id);
    if (productIndex === -1) {
      throw new Error(`Product with id ${id} not found`);
    }
    const updatedProduct = { ...this.productList[productIndex], ...updateProductDto };
    this.productList[productIndex] = updatedProduct;
    return updatedProduct;
  }


  deleteProduct(id: string): Product[] {
    const productIndex = this.productList.findIndex(product => product.id === id);
    if (productIndex === -1) {
      throw new Error(`Product with id ${id} not found`);
    }
    this.productList.splice(productIndex, 1);
    return this.getAllProducts();
  }



}
