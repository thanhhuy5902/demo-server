import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpException,
  HttpStatus,
  Put,
  Query,
} from '@nestjs/common';
import { ProductService } from './product.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './entities/product.entity';

@Controller('product')
export class ProductController {
  constructor(private productService: ProductService) {}


  @Get()
  getAllProducts(){
    try{
      return this.productService.getAllProducts()
    }catch (error){
      throw new HttpException('Error fetching products', HttpStatus.BAD_REQUEST);
    }
  }


  @Get('with-rpc')
  async getAllProductWithRPC(){
    try{
      return await this.productService.getAllProductsWithRPC();
    }catch (error){
      throw new HttpException(error, HttpStatus.BAD_REQUEST);
    }
  }


  @Get('by-id-with-rpc/:id')
  async getProductbyIdWithRPC(@Param('id') id: string): Promise<Product> {
    try{
      return await this.productService.getProductByIdWithRPC(id);
    }catch (e) {
      throw new HttpException(e, HttpStatus.NOT_FOUND);
    }
  }


  @Get('get-by-id/:id')
  async getProductById(@Param('id') id: string): Promise<Product> {
    try {
      console.log(id);
      return await this.productService.getProductById(id);
    } catch (error) {
      throw new HttpException(`Error fetching product with id ${id}`, HttpStatus.NOT_FOUND);
    }
  }
//get by id with query parameter
  @Get('get-product-pagination')
  getProductPagination(@Query() res: any): Product[] {
    try {
      console.log(res);
      //parse res.page to number
      let page = parseInt(res.page);
      let limit = parseInt(res.limit);
      return this.productService.getAllProductsWithPagination(page,limit);
      // return this.productService.getProductById(id);
    } catch (error) {
      throw new HttpException(`Error fetching product with id ${res.id}`, HttpStatus.NOT_FOUND);
    }
  }


  @Post()
  addProduct(@Body() createProductDto: CreateProductDto) {
    try {
      return this.productService.addProduct(createProductDto);
    } catch (error) {
      throw new HttpException('Error adding product', HttpStatus.BAD_REQUEST);
    }
  }

  @Put(':id')
  async updateProduct(
    @Param('id') id: string,
    @Body() updateProductDto: UpdateProductDto,
  ): Promise<Product[]> {
    try {
      return await this.productService.updateProduct(id, updateProductDto);
    } catch (error) {
      throw new HttpException(error, HttpStatus.BAD_REQUEST);
    }
  }


  @Delete(':id')
  async deleteProduct(@Param('id') id: string): Promise<Product[]> {
    try {
      return await this.productService.deleteProduct(id);
    } catch (error) {
      throw new HttpException(`Error deleting product with id ${id}`, HttpStatus.BAD_REQUEST);
    }
  }



}
