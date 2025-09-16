import { registerAs } from "@nestjs/config";
export default registerAs("database", () => ({
    uri: `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.9psfy8r.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`,
    pass: process.env.DB_PASSWORD
}))