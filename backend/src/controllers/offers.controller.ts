import type { Request, Response } from "express"
import { Offer } from "../models"

export class OffersController {
  constructor(private readonly generateCode: () => string) {}

  public async createOffer(req: Request, res: Response) {
    try {
      const name = typeof req.body?.name === "string" ? req.body.name.trim() : ""
      const discountPercentage = req.body?.discountPercentage

      if (
          !name ||
          name.length > 255 ||
          typeof discountPercentage !== "number" ||
          !Number.isInteger(discountPercentage) ||
          discountPercentage < 1 ||
          discountPercentage > 100
      ) {
        return res.status(400).json({ message: "Invalid name or discountPercentage" })
      }

      for (let attempt = 0; attempt < 10; attempt++) {
        try {
          const offer = await Offer.create({
            name,
            code: this.generateCode(),
            discountPercentage,
            isUsed: false
          })

          return res.status(201).json(offer)
        } catch (er) {
          console.log("internal server error" + er)
          if (er instanceof Error && er.name === "SequelizeUniqueConstraintError") {
            continue
          }
          return res.status(500).json({ message: "internal server error" })
        }
      }

      return res.status(500).json({ message: "Could not generate unique code" })
    } catch (er) {
      console.log("internal server error" + er)
      return res.status(500).json({ message: "internal server error" })
    }
  }

  public async getOffers(_req: Request, res: Response) {
    try {
      const offers = await Offer.findAll({
        where: { isUsed: false },
        order: [["id", "ASC"]],
        attributes: ["id", "name", "code", "discountPercentage", "isUsed"]
      })

      return res.status(200).json(offers)
    } catch (er) {
      console.log("internal server error" + er)
      return res.status(500).json({ message: "internal server error" })
    }
  }
}