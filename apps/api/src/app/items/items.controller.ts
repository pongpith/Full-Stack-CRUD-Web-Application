import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, UseGuards } from '@nestjs/common';
import { GetUser } from '../auth/decorator/get-user.decorator';
import { JwtAuthGuard } from '../auth/guard/jwt.guard';
import { CreateItemDto, UpdateItemDto } from './dto/item.dto';
import { ItemsService } from './items.service';

@UseGuards(JwtAuthGuard)
@Controller('items')
export class ItemsController {
    constructor(private itemsService: ItemsService) { }

    @Post()
    create(@GetUser('id') userId: number, @Body() dto: CreateItemDto) {
        return this.itemsService.create(userId, dto);
    }

    @Get()
    findAll(@GetUser('id') userId: number) {
        return this.itemsService.findAll(userId);
    }

    @Get(':id')
    findOne(@GetUser('id') userId: number, @Param('id', ParseIntPipe) id: number) {
        return this.itemsService.findOne(userId, id);
    }

    @Patch(':id')
    update(
        @GetUser('id') userId: number,
        @Param('id', ParseIntPipe) id: number,
        @Body() dto: UpdateItemDto,
    ) {
        return this.itemsService.update(userId, id, dto);
    }

    @Delete(':id')
    delete(@GetUser('id') userId: number, @Param('id', ParseIntPipe) id: number) {
        return this.itemsService.delete(userId, id);
    }
}
