import { Injectable } from "@nestjs/common";
import { MongooseModuleOptions, MongooseOptionsFactory } from "@nestjs/mongoose";
import { Connection } from "mongoose";
@Injectable()
export class MongooseConfigService implements MongooseOptionsFactory {
    createMongooseOptions(): Promise<MongooseModuleOptions> | MongooseModuleOptions {
        return {
            uri: `mongodb+srv://jooyosef173_db_user:YeL45eP5iEX7PFoS@cluster0.9psfy8r.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`,
            onConnectionCreate(connection: Connection) {
                connection.on('connected', () => {
                    console.log("connected with mongoDB");
                })
                connection.on('open', () => console.log('open'));
                return connection
            },
        }
    }
}   