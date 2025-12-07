import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  ParseUUIDPipe,
  Put,
  HttpCode,
  NotFoundException,
} from '@nestjs/common';
import { AlbumService } from './album.service';
import { CreateAlbumDto } from './dto/create-album.dto';
import { UpdateAlbumDto } from './dto/update-album.dto';
// import { EventEmitter2 } from '@nestjs/event-emitter';
// import { AlbumDeletedEvent } from './events/album-deleted.event';
// import { ALBUM_DELETE } from './events/name.event';

@Controller('album')
export class AlbumController {
  constructor(
    private readonly albumService: AlbumService,
    // private eventEmitter: EventEmitter2,
  ) {}

  @Post()
  async create(@Body() createAlbumDto: CreateAlbumDto) {
    return this.albumService.create(createAlbumDto);
  }

  @Get()
  async findAll() {
    return this.albumService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    const foundAlbum = await this.albumService.findOne(id);
    if (!foundAlbum) {
      throw new NotFoundException(`Album with id ${id} doesnt exist`);
    }
    return foundAlbum;
  }

  @Put(':id')
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateAlbumDto: UpdateAlbumDto,
  ) {
    const updateAlbum = await this.albumService.update(id, updateAlbumDto);
    if (!updateAlbum) {
      throw new NotFoundException(`Album with id ${id} doesnt exist`);
    }
    return updateAlbum;
  }

  @Delete(':id')
  @HttpCode(204)
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    const foundAlbum = await this.albumService.findOne(id);
    if (!foundAlbum) {
      throw new NotFoundException(`Album with id ${id} doesnt exist`);
    }
    // const newEvent = new AlbumDeletedEvent({ id: foundAlbum.id });
    // this.eventEmitter.emit(ALBUM_DELETE, newEvent);
    return this.albumService.remove(id);
  }
}
