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
  async findAll() {
    return this.favoriteService.findAll();
  }

  @Post('track/:id')
  async addTrack(@Param('id', ParseUUIDPipe) id: string) {
    const addedTrack = await this.favoriteService.addTrack(id);
    if (!addedTrack) {
      throw new UnprocessableEntityException(
        `Track with id ${id} doesnt exist`,
      );
    }
    return addedTrack;
  }

  @Delete('track/:id')
  @HttpCode(204)
  async removeTrack(@Param('id', ParseUUIDPipe) id: string) {
    const deleteTrack = await this.favoriteService.removeTrack(id);
    if (!deleteTrack) {
      throw new NotFoundException(`Artist with id ${id} doesnt exist`);
    }
    return;
  }

  @Post('album/:id')
  async addAlbum(@Param('id', ParseUUIDPipe) id: string) {
    const addedAlbum = await this.favoriteService.addAlbum(id);
    if (!addedAlbum) {
      throw new UnprocessableEntityException(
        `Album with id ${id} doesnt exist`,
      );
    }
    return addedAlbum;
  }

  @Delete('album/:id')
  @HttpCode(204)
  async removeAlbum(@Param('id', ParseUUIDPipe) id: string) {
    const deleteAlbum = await this.favoriteService.removeAlbum(id);
    if (!deleteAlbum) {
      throw new NotFoundException(`Album with id ${id} doesnt exist`);
    }
    return;
  }

  @Post('artist/:id')
  async addArtist(@Param('id', ParseUUIDPipe) id: string) {
    const addedArtist = await this.favoriteService.addArtist(id);
    if (!addedArtist) {
      throw new UnprocessableEntityException(
        `Artist with id ${id} doesnt exist`,
      );
    }
    return addedArtist;
  }

  @Delete('artist/:id')
  @HttpCode(204)
  async removeArtist(@Param('id', ParseUUIDPipe) id: string) {
    const deleteArtist = await this.favoriteService.removeArtist(id);
    if (!deleteArtist) {
      throw new NotFoundException(`Artist with id ${id} doesnt exist`);
    }
    return;
  }
}
