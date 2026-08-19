import { Body, Controller, Get, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ParticipantesService } from './participantes.service';
import { CriarParticipanteDto } from './dto/criar-participante.dto';

@Controller('participantes')
export class ParticipantesController {
  constructor(private readonly participantesService: ParticipantesService) { }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async criar(@Body() dto: CriarParticipanteDto) {
    return this.participantesService.criar(dto);
  }

  @Get()
  async listar() {
    return this.participantesService.listar();
  }
}
