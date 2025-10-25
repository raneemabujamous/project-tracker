import { Organization } from '@/packages/domins';
import { OrganizationEntity } from '../entities/organization.entity';

export class OrganizationMapper {
  static toDomain(entity: OrganizationEntity): Organization {
    const organization = new Organization();
    organization.organization_id = entity.organization_id;
    organization.organization_title = entity.organization_title;
    organization.difficulty = entity.difficulty;    
    organization.createdAt = entity.createdAt;
    organization.updatedAt = entity.updatedAt;
    organization.time_started =entity.time_started
    return organization;
  }

  static toPersistence(organization: Organization): OrganizationEntity {
    const entity = new OrganizationEntity();
    entity.organization_id = organization.organization_id;
    entity.organization_title = organization.organization_title;
    entity.difficulty = organization.difficulty;
    entity.createdAt = organization.createdAt;
    entity.updatedAt = organization.updatedAt;
    entity.time_started = organization.time_started;

    return entity;
  }
}
