import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  create(dto: CreateProductDto) {
    const { images, ...productData } = dto;

    return this.prisma.product.create({
      data: {
        ...productData,

        images: images?.length
          ? {
              create: images.map((url, index) => ({
                url,
                isPrimary: index === 0,
              })),
            }
          : undefined,
      },

      include: {
        images: true,
      },
    });
  }


  async findAll(query: any) {

    const {
      category,
      type,
      gender,
      minPrice,
      maxPrice,
      sort,
      search,
    } = query;


    const where: any = {};


    // ====================================================
    // CATEGORY ID FILTER
    // ====================================================

    if (category) {
      where.categoryId = category;
    }


    // ====================================================
    // CATEGORY TYPE FILTER
    // PERFUME / FASHION
    // ====================================================

    if (type) {
      where.category = {
        type: type,
      };
    }


    // ====================================================
    // GENDER FILTER
    // ====================================================

    if (gender) {
      where.gender = gender;
    }


    // ====================================================
    // PRICE FILTER
    // ====================================================

    if (minPrice || maxPrice) {

      where.price = {};

      if (minPrice) {
        where.price.gte = Number(minPrice);
      }

      if (maxPrice) {
        where.price.lte = Number(maxPrice);
      }
    }


    // ====================================================
    // SEARCH
    // ====================================================

    if (search) {
      where.name = {
        contains: search,
        mode: 'insensitive',
      };
    }


    // ====================================================
    // SORT
    // ====================================================

    let orderBy: any = {
      createdAt: 'desc',
    };

    if (sort === 'price_asc') {
      orderBy = {
        price: 'asc',
      };
    }

    if (sort === 'price_desc') {
      orderBy = {
        price: 'desc',
      };
    }


    // ====================================================
    // GET PRODUCTS
    // ====================================================

    return this.prisma.product.findMany({

      where,

      orderBy,

      include: {
        images: true,
        category: true,
        brand: true,
        variants: true,
      },

    });
  }


  async findOne(id: string) {

    const product = await this.prisma.product.findUnique({

      where: {
        id,
      },

      include: {
        images: true,
        category: true,
        brand: true,
        variants: true,
        reviews: true,
      },

    });


    if (!product) {
      throw new NotFoundException('Product not found');
    }


    return product;
  }


  update(id: string, dto: UpdateProductDto) {
    return this.prisma.product.update({
      where: {
        id,
      },

      data: dto as any,
    });
  }


  remove(id: string) {
    return this.prisma.product.delete({
      where: {
        id,
      },
    });
  }
}