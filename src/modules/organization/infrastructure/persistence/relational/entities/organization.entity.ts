import {
  Column,
  AfterLoad,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  Index,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  OneToMany,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { Organization } from '../../../../../../packages/domins';
import { EntityRelationalHelper } from '../../../../../../utils/relational-entity-helper'
import { ProjectEntity } from '@/modules/project/infrastructure/persistence/relational/entities/project.entity';


@Entity({
  name: 'organizations',
})
export class OrganizationEntity extends EntityRelationalHelper implements Organization {
  @PrimaryGeneratedColumn()
  organization_id: number;

  @Column()
  organization_title: string;

  @Column()
  difficulty: number;

  @Column()
  time_started: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;
  @OneToMany(() => ProjectEntity, (project) => project.user, {
    onDelete: 'CASCADE',
  })
  projects: ProjectEntity[];



}
