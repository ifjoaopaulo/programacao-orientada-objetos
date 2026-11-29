import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('filmes')
export class Filme {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column({ type: 'varchar' })
  titulo: string;

  @Column({ type: 'numeric' })
  ano: number;

  @Column({ type: 'numeric' })
  nota: number;
}
