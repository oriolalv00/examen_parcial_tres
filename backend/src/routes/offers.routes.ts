import { Router } from "express"
import { OffersController } from "../controllers/offers.controller"
import { generateSixDigitCode } from "../utils/generateCode.util"

export class OffersRoutes {
  static get router(): Router {
    const router = Router()
    const offersController = new OffersController(generateSixDigitCode)

    router.get("/", offersController.getOffers.bind(offersController))
    router.post("/", offersController.createOffer.bind(offersController))

    return router
  }
}