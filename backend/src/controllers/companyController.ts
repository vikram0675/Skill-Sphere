import { Request, Response } from "express";
import { getAllCompanies } from "../services/graphService";

export async function getCompanies(req: Request, res: Response) {
  try {
    const companies = await getAllCompanies();

    res.json({
      success: true,
      count: companies.length,
      data: companies,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch companies",
    });
  }
}