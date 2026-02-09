import { Column, DeleteDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Breed {

    @PrimaryGeneratedColumn()
        id: number;
    
        @Column({ length: 100 })
        name: string;
    
        @DeleteDateColumn()
        deletedAt?: Date;
}
