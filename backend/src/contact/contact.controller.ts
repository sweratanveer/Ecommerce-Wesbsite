import { Body, Controller, Get, Post } from '@nestjs/common';
import { ContactService } from './contact.service';
import { CreateContactDto } from './dto/create-contact.dto';

@Controller('contact')
export class ContactController {
  constructor(private readonly contactService: ContactService) {}

  @Post()
  createMessage(@Body() dto: CreateContactDto) {
    return this.contactService.createMessage(dto);
  }

  @Get()
  getMessages() {
    return this.contactService.getMessages();
  }
}