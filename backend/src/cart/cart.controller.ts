import { Body, Controller, Delete, Get, Param, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { CartService } from './cart.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('cart')
export class CartController {
  constructor(private cartService: CartService) {}

  @Get()
  getCart(@Req() req: any) {
    return this.cartService.getCart(req.user.userId);
  }

  @Post('items')
  addItem(@Req() req: any, @Body() body: { productId: string; quantity: number; variantId?: string }) {
    return this.cartService.addItem(req.user.userId, body.productId, body.quantity, body.variantId);
  }

  @Patch('items/:id')
  updateItem(@Param('id') id: string, @Body() body: { quantity: number }) {
    return this.cartService.updateItem(id, body.quantity);
  }

  @Delete('items/:id')
  removeItem(@Param('id') id: string) {
    return this.cartService.removeItem(id);
  }
}
