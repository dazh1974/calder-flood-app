import { Module } from "@nestjs/common";
import { HealthModule } from "./status.js";
@Module({ imports: [HealthModule] })
export class AppModule {}
