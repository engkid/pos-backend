import { Request, Response } from "express";
import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import config from "../config";

const adapter = new PrismaPg({
    connectionString: config.databaseUrl,
})

const prisma = new PrismaClient({
    adapter,
})

export const posController = {
    async getMerchants(req: Request<{}, any, any>, res: Response) {
        const merchants = await prisma.merchant.findMany()
        res.json(merchants)
    }
}