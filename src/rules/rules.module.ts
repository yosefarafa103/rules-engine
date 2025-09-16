import { Module } from '@nestjs/common';
import { RulesController } from './rules.controller';
import { RulesService } from './rules.service';
import { MongooseModule } from '@nestjs/mongoose';
import { Rule, RuleSchema } from 'src/models/rule.model';
import { MongooseConfigService } from 'src/config/MongooseConfigService';

@Module({
  imports: [MongooseModule.forFeature([{ name: Rule.name, schema: RuleSchema, },])],
  controllers: [RulesController],
  providers: [RulesService, MongooseConfigService]
})
export class RulesModule { }
