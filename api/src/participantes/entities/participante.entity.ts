import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('participantes')
export class Participante {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nome: string;

  @Column()
  email: string;
}
