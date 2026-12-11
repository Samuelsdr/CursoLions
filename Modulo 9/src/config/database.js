
import mongoose from "mongoose";

async function conectarBanco() {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI não foi definida!");
        }

        await mongoose.connect(process.env.MONGO_URI);

        console.log("Conectado ao MongoDB!");
    } catch (error) {
        console.error("Erro ao conectar ao DB:", error.message);
        process.exit(1);
    }
}

export default conectarBanco;
