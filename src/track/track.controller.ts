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
import { TrackDeletedEvent } from './events/track-deleted.event';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { TRACK_DELETE } from './events/name.event';

@Controller('track')
export class TrackController {
  constructor(
    private readonly trackService: TrackService,
    private eventEmitter: EventEmitter2,
  ) {}

  @Post()
  create(@Body() createTrackDto: CreateTrackDto) {
    return this.trackService.create(createTrackDto);
  }

  @Get()
  findAll() {
    return this.trackService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    const foundTrack = this.trackService.findOne(id);
    if (!foundTrack) {
      throw new NotFoundException(`Track with id ${id} doesnt exist`);
    }
    return foundTrack;
  }

  @Put(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateTrackDto: UpdateTrackDto,
  ) {
    const updatedTrack = this.trackService.update(id, updateTrackDto);
    if (!updatedTrack) {
      throw new NotFoundException(`Track with id ${id} doesnt exist`);
    }
    return updatedTrack;
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseUUIDPipe) id: string) {
    const foundTrack = this.trackService.findOne(id);
    if (!foundTrack) {
      throw new NotFoundException(`Track with id ${id} doesnt exist`);
    }
    const newEvent = new TrackDeletedEvent({ id: foundTrack.id });
    this.eventEmitter.emit(TRACK_DELETE, newEvent);
    return this.trackService.remove(id);
  }
}
