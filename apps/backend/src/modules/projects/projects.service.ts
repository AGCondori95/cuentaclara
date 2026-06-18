import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Project } from './project.entity';
import { Repository } from 'typeorm';
import { Client } from '../clients/client.entity';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';

@Injectable()
export class ProjectsService {
  constructor(
    @InjectRepository(Project)
    private readonly projectsRepo: Repository<Project>,
    @InjectRepository(Client)
    private readonly clientsRepo: Repository<Client>,
  ) {}

  async create(userId: string, dto: CreateProjectDto): Promise<Project> {
    await this.assertClientOwnership(userId, dto.clientId);
    const project = this.projectsRepo.create({ ...dto, userId });
    return this.projectsRepo.save(project);
  }

  async findAll(userId: string, clientId?: string): Promise<Project[]> {
    return this.projectsRepo.find({
      where: clientId ? { userId, clientId } : { userId },
      relations: { client: true },
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(userId: string, id: string): Promise<Project> {
    const project = await this.projectsRepo.findOne({
      where: { id, userId },
      relations: { client: true },
    });
    if (!project) throw new NotFoundException('Project not found');
    return project;
  }

  async update(
    userId: string,
    id: string,
    dto: UpdateProjectDto,
  ): Promise<Project> {
    const project = await this.findOne(userId, id);
    if (dto.clientId && dto.clientId !== project.clientId) {
      await this.assertClientOwnership(userId, dto.clientId);
    }
    Object.assign(project, dto);
    return this.projectsRepo.save(project);
  }

  async remove(userId: string, id: string): Promise<void> {
    const project = await this.findOne(userId, id);
    await this.projectsRepo.remove(project);
  }

  private async assertClientOwnership(
    userId: string,
    clientId: string,
  ): Promise<void> {
    const client = await this.clientsRepo.findOne({
      where: { id: clientId, userId },
    });
    if (!client)
      throw new ForbiddenException('Client does not belong to current user');
  }
}
