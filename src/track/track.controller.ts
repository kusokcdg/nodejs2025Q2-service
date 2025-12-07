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
import { TrackService } from './track.service';
import { CreateTrackDto } from './dto/create-track.dto';
import { UpdateTrackDto } from './dto/update-track.dto';
// import { EventEmitter2 } from '@nestjs/event-emitter';

@Controller('track')
export class TrackController {
  constructor(
    private readonly trackService: TrackService,
    // private eventEmitter: EventEmitter2,
  ) {}

  @Post()
  async create(@Body() createTrackDto: CreateTrackDto) {
    return this.trackService.create(createTrackDto);
  }

  @Get()
  async findAll() {
    return this.trackService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    const foundTrack = await this.trackService.findOne(id);
    if (!foundTrack) {
      throw new NotFoundException(`Track with id ${id} doesnt exist`);
    }
    return foundTrack;
  }

  @Put(':id')
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateTrackDto: UpdateTrackDto,
  ) {
    const updatedTrack = await this.trackService.update(id, updateTrackDto);
    if (!updatedTrack) {
      throw new NotFoundException(`Track with id ${id} doesnt exist`);
    }
    return updatedTrack;
  }

  @Delete(':id')
  @HttpCode(204)
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    const foundTrack = await this.trackService.findOne(id);
    if (!foundTrack) {
      throw new NotFoundException(`Track with id ${id} doesnt exist`);
    }
    return this.trackService.remove(id);
  }
}
