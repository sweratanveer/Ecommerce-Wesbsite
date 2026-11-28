import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class WishlistService {
  constructor(private prisma: PrismaService) {}

  async getWishlist(userId: string) {
    let wishlist = await this.prisma.wishlist.findUnique({
      where: { userId },
      include: { items: { include: { product: true } } },
    });
    if (!wishlist) {
      wishlist = await this.prisma.wishlist.create({
        data: { userId },
        include: { items: { include: { product: true } } },
      });
    }
    return wishlist;
  }

  async addItem(userId: string, productId: string) {
    const wishlist = await this.getWishlist(userId);
    const existing = await this.prisma.wishlistItem.findFirst({
      where: { wishlistId: wishlist.id, productId },
    });
    if (existing) return existing;

    return this.prisma.wishlistItem.create({
      data: { wishlistId: wishlist.id, productId },
    });
  }

  removeItem(itemId: string) {
    return this.prisma.wishlistItem.delete({ where: { id: itemId } });
  }
}
