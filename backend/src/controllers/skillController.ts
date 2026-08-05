import { Request, Response } from "express";
import { getAllSkills } from "../services/graphService";

export async function getSkills(req: Request, res: Response) {
  try {
    const skills = await getAllSkills();

    res.json({
      success: true,
      count: skills.length,
      data: skills,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch skills",
    });
  }
}