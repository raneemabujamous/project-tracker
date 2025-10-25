import {
  Injectable,
} from '@nestjs/common';
import { OrganizationRepository } from './infrastructure/persistence/organization.repository';
import { User } from '../../packages/domins'
import { NullableType } from '@/utils/types/nullable.type';
import { EntityCondition } from '@/utils/types/entity-condition.type';

@Injectable()
export class OrganizationsService {
  constructor(private readonly organizationRepository: OrganizationRepository,

    
  ) {}





  
}
