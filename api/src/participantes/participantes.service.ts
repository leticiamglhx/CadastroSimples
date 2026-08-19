import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CriarParticipanteDto } from './dto/criar-participante.dto';
import { Participante } from './entities/participante.entity';

@Injectable()
export class ParticipantesService {
  constructor(
    @InjectRepository(Participante)
    private readonly participanteRepository: Repository<Participante>,
  ) { }

  async criar(dto: CriarParticipanteDto): Promise<Participante> {
    const novoParticipante = this.participanteRepository.create(dto);
    return this.participanteRepository.save(novoParticipante);
  }

  async listar(): Promise<Participante[]> {
    return this.participanteRepository.find();
  }
}
