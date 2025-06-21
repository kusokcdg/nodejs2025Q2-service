import {
  Controller,
  Get,
  Post,
  Param,
  Delete,
  ParseUUIDPipe,
  NotFoundException,
  UnprocessableEntityException,
  HttpCode,
} from '@nestjs/common';
import { FavoriteService } from './favorite.service';

@Controller('favs')
export class FavoriteController {
  constructor(private readonly favoriteService: FavoriteService) {}

  @Get()
  findAll() {
    return this.favoriteService.findAll();
  }

  @Post('track/:id')
  addTrack(@Param('id', ParseUUIDPipe) id: string) {
    const addedTrack = this.favoriteService.addTrack(id);
    if (!addedTrack) {
      throw new UnprocessableEntityException(
        `Track with id ${id} doesnt exist`,
      );
    }
    return addedTrack;
  }

  @Delete('track/:id')
  @HttpCode(204)
  removeTrack(@Param('id', ParseUUIDPipe) id: string) {
    const deleteTrack = this.favoriteService.removeTrack(id);
    if (!deleteTrack) {
      throw new NotFoundException(`Artist with id ${id} doesnt exist`);
    }
    return;
  }

  @Post('album/:id')
  addAlbum(@Param('id', ParseUUIDPipe) id: string) {
    const addedAlbum = this.favoriteService.addAlbum(id);
    if (!addedAlbum) {
      throw new UnprocessableEntityException(
        `Album with id ${id} doesnt exist`,
      );
    }
    return addedAlbum;
  }

  @Delete('album/:id')
  @HttpCode(204)
  removeAlbum(@Param('id', ParseUUIDPipe) id: string) {
    const deleteAlbum = this.favoriteService.removeAlbum(id);
    if (!deleteAlbum) {
      throw new NotFoundException(`Album with id ${id} doesnt exist`);
    }
    return;
  }

  @Post('artist/:id')
  addArtist(@Param('id', ParseUUIDPipe) id: string) {
    const addedArtist = this.favoriteService.addArtist(id);
    if (!addedArtist) {
      throw new UnprocessableEntityException(
        `Artist with id ${id} doesnt exist`,
      );
    }
    return addedArtist;
  }

  @Delete('artist/:id')
  @HttpCode(204)
  removeArtist(@Param('id', ParseUUIDPipe) id: string) {
    const deleteArtist = this.favoriteService.removeArtist(id);
    if (!deleteArtist) {
      throw new NotFoundException(`Artist with id ${id} doesnt exist`);
    }
    return;
  }
}
