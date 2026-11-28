import { Body, Controller, Delete, Get, Param, Post, Req, UseGuards } from '@nestjs/common';
import { WishlistService } from './wishlist.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('wishlist')
export class WishlistController {
  constructor(private wishlistService: WishlistService) {}

  @Get()
  getWishlist(@Req() req: any) {
    return this.wishlistService.getWishlist(req.user.userId);
  }

  @Post('items')
  addItem(@Req() req: any, @Body() body: { productId: string }) {
    return this.wishlistService.addItem(req.user.userId, body.productId);
  }

  @Delete('items/:id')
  removeItem(@Param('id') id: string) {
    return this.wishlistService.removeItem(id);
  }
}
