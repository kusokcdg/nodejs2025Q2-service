import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  ParseUUIDPipe,
  NotFoundException,
  Put,
  HttpCode,
} from '@nestjs/common';
import { ArtistService } from './artist.service';
import { CreateArtistDto } from './dto/create-artist.dto';
import { UpdateArtistDto } from './dto/update-artist.dto';
import { EventEmitter2 } from '@nestjs/event-emitter';
// import { ArtistDeletedEvent } from './events/artist-deleted.event';
// import { ARTIST_DELETE } from './events/name.event';

@Controller('artist')
export class ArtistController {
  constructor(
    private readonly artistService: ArtistService,
    private eventEmitter: EventEmitter2,
  ) {}

  @Post()
  async create(@Body() createArtistDto: CreateArtistDto) {
    return this.artistService.create(createArtistDto);
  }

  @Get()
  async findAll() {
    return this.artistService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    const foundArtist = await this.artistService.findOne(id);
    if (!foundArtist) {
      throw new NotFoundException(`Artist with id ${id} doesnt exist`);
    }
    return foundArtist;
  }

  @Put(':id')
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateArtistDto: UpdateArtistDto,
  ) {
    const updatedArtist = await this.artistService.update(id, updateArtistDto);
    if (!updatedArtist) {
      throw new NotFoundException(`Artist with id ${id} doesnt exist`);
    }
    return updatedArtist;
  }

  @Delete(':id')
  @HttpCode(204)
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    const foundArtist = await this.artistService.findOne(id);
    if (!foundArtist) {
      throw new NotFoundException(`Artist with id ${id} doesnt exist`);
    }

    // const newEvent = new ArtistDeletedEvent({ id: foundArtist.id });
    // this.eventEmitter.emit(ARTIST_DELETE, newEvent);
    return this.artistService.remove(id);
  }
}
