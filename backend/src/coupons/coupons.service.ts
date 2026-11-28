import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CouponsService {
  constructor(private prisma: PrismaService) {}

  create(data: any) {
    return this.prisma.coupon.create({ data });
  }

  findAll() {
    return this.prisma.coupon.findMany();
  }

  async validate(code: string, orderValue: number) {
    const coupon = await this.prisma.coupon.findUnique({ where: { code } });
    if (!coupon || !coupon.isActive) throw new NotFoundException('Invalid coupon');
    if (coupon.expiresAt && coupon.expiresAt < new Date()) {
      throw new BadRequestException('Coupon expired');
    }
    if (coupon.minOrderValue && orderValue < Number(coupon.minOrderValue)) {
      throw new BadRequestException('Order value too low for this coupon');
    }
    return coupon;
  }

  remove(id: string) {
    return this.prisma.coupon.delete({ where: { id } });
  }
}
