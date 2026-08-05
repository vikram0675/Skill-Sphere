import { Request, Response } from "express";

import {
  recommendBySkill,
  learningPath,
  searchEverything,
} from "../services/graphService";

export async function recommend(req: Request, res: Response) {
  try {
    const skill = String(req.params.skill);

    const data = await recommendBySkill(skill);

    res.json({
      success: true,
      count: data.length,
      data,
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: "Recommendation failed",
    });
  }
}

export async function prerequisites(req: Request, res: Response) {
  try {
    const skill = String(req.params.skill);

    const data = await learningPath(skill);

    res.json({
      success: true,
      count: data.length,
      data,
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: "Learning path failed",
    });
  }
}

export async function search(req: Request, res: Response) {
  try {
    const keyword = String(req.query.q ?? "");

    const data = await searchEverything(keyword);

    res.json({
      success: true,
      count: data.length,
      data,
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: "Search failed",
    });
  }
}