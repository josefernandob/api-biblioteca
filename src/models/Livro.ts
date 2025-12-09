import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('livros')
export class Livro {
  // id: Identificador único (chave primária) [cite: 8]
  @PrimaryGeneratedColumn()
  id!: number;

  // titulo: Título do livro [cite: 9]
  @Column()
  titulo!: string;

  // autor: Nome do autor principal [cite: 10]
  @Column()
  autor!: string;

  // isbn: Número ISBN (identificador padrão internacional) [cite: 11]
  @Column({ unique: true })
  isbn!: string;

  // anoPublicacao: Ano em que o livro foi publicado [cite: 12]
  @Column('int')
  anoPublicacao!: number;

  // disponivel: Status de disponibilidade (booleano) [cite: 13]
  @Column({ default: true })
  disponivel!: boolean;
}