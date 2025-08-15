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

//get by id with query parameter
  @Get('get-product-pagination')
  getProductById(@Query() res: any): Product[] {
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

  @Get('get-by-id/:id')
  getProductByIdTest(@Param('id') id: string): Product {
    try {
      console.log(id);
      return this.productService.getProductById(id);
    } catch (error) {
      throw new HttpException(`Error fetching product with id ${id}`, HttpStatus.NOT_FOUND);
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
  updateProduct(
    @Param('id') id: string,
    @Body() updateProductDto: UpdateProductDto,
  ): Product {
    try {
      return this.productService.updateProduct(id, updateProductDto);
    } catch (error) {
      throw new HttpException(`Error updating product with id ${id}`, HttpStatus.BAD_REQUEST);
    }
  }



  @Delete(':id')
  deleteProduct(@Param('id') id: string): Product[] {
    try {
      return this.productService.deleteProduct(id);
    } catch (error) {
      throw new HttpException(`Error deleting product with id ${id}`, HttpStatus.BAD_REQUEST);
    }
  }



}
