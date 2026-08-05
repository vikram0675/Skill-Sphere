import { Request, Response } from "express";
import { getAllJobs } from "../services/graphService";

export async function getJobs(req: Request, res: Response) {
  try {
    const jobs = await getAllJobs();

    res.json({
      success: true,
      count: jobs.length,
      data: jobs,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch jobs",
    });
  }
}