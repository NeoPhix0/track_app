import { Request, Response } from "express";
import { WilayaService } from "../services/wilayaService";

export class WilayaController {
  private wilayaService: WilayaService;

  constructor() {
    this.wilayaService = new WilayaService();
  }

  public getAll = async (req: Request, res: Response) => {
    try {
      const wilayas = await this.wilayaService.findAll();
      res.status(200).json(wilayas);
    } catch (error) {
      console.error(error);
      res
        .status(500)
        .json({ error: "Erreur lors de la récupération des wilayas" });
    }
  };

  public getById = async (req: Request, res: Response) => {
    try {
      const id = parseInt(req.params.id);
      const wilaya = await this.wilayaService.findOneBy({ id });
      if (wilaya) {
        res.status(200).json(wilaya);
      } else {
        res.status(404).json({ error: "Wilaya not found" });
      }
    } catch (error) {
      console.error(error);
      res
        .status(500)
        .json({ error: "Erreur lors de la récupération de la wilaya" });
    }
  };
}
