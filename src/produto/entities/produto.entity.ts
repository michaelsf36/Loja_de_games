import { IsNotEmpty } from "class-validator";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Categoria } from "../../categoria/entities/categoria.entity";

@Entity({ name: "tb_produtos" })
export class Produto {

    @PrimaryGeneratedColumn()
    id: number;

    @IsNotEmpty()
    @Column({ name: 'numero_compra', unique: true, length: 100 })
    numeroCompra: string;

    @IsNotEmpty()
    @Column({ type: 'decimal', precision: 10, scale: 2 })
    valor: number;

    @IsNotEmpty()
    @Column({ name: 'nome_produto', length: 100 })
    nome: string;

    @IsNotEmpty()
    @Column({ length: 100 })
    jogos: string;

    @ManyToOne(() => Categoria, (categoria) => categoria.produtos, {
        onDelete: "CASCADE"
    })
    categoria: Categoria;
    static categoria: any;
}
