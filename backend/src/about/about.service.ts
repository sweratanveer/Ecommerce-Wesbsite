import { Injectable } from '@nestjs/common';

@Injectable()
export class AboutService {
  getAbout() {
    return {
      brand: 'SCENT HAVEN',
      title: 'Elegance in Every Scent',
      description:
        'SCENT HAVEN is a modern ecommerce brand offering premium perfumes and elegant fashion products for customers who value quality, style and individuality.',
      mission:
        'Our mission is to make premium fragrances and fashion accessible while providing a smooth and enjoyable online shopping experience.',
      vision:
        'Our vision is to become a trusted fashion and fragrance destination in Pakistan and beyond.',
      values: [
        'Premium Quality',
        'Customer Satisfaction',
        'Elegant Design',
        'Reliable Service',
      ],
    };
  }
}