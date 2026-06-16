import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Client } from './client.entity';
import { Repository } from 'typeorm';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';

@Injectable()
export class ClientsService {
  constructor(
    @InjectRepository(Client)
    private readonly clientsRepo: Repository<Client>,
  ) {}

  async create(userId: string, dto: CreateClientDto): Promise<Client> {
    const client = this.clientsRepo.create({ ...dto, userId });
    return this.clientsRepo.save(client);
  }

  async findAll(userId: string): Promise<Client[]> {
    return this.clientsRepo.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(userId: string, id: string): Promise<Client> {
    const client = await this.clientsRepo.findOne({
      where: { id, userId },
      relations: { projects: true },
    });
    if (!client) throw new NotFoundException('Client not found');
    return client;
  }

  async update(
    userId: string,
    id: string,
    dto: UpdateClientDto,
  ): Promise<Client> {
    const client = await this.findOne(userId, id);
    Object.assign(client, dto);
    return this.clientsRepo.save(client);
  }

  async remove(userId: string, id: string): Promise<void> {
    const client = await this.findOne(userId, id);
    await this.clientsRepo.remove(client);
  }
}
