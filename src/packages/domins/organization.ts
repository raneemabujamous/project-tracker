import { Exclude, Expose } from 'class-transformer';

export class Organization {
  organization_id: number;
  organization_title: string 
  difficulty:number;
  time_started:Date
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date;
}
