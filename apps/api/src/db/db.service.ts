import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { drizzle, NodePgDatabase } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';

@Injectable()
export class DbService implements OnModuleInit, OnModuleDestroy {
  private pool: Pool;
  public db: NodePgDatabase;

  constructor(private readonly configService: ConfigService) {
    const connectionString = this.configService.get<string>('DATABASE_URL');
    if (!connectionString) {
      throw new Error('DATABASE_URL is not defined');
    }

    this.pool = new Pool({ connectionString });
    this.db = drizzle(this.pool);
  }

  async onModuleInit() {
    await this.pool.connect();
    console.log('✅ Database connected');
  }

  async onModuleDestroy() {
    await this.pool.end();
    console.log('❌ Database disconnected');
  }
}
