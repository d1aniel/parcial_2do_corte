import { Request, Response } from "express";
import { News, NewsI } from "../models/DR_news";
import { Author } from "../models/DR_authors";

export class NewsController {
  public async getAllNews(req: Request, res: Response) {
    try {
      const news: NewsI[] = await News.findAll({
        where: { status: "ACTIVE" },
        include: [{ model: Author, as: "author" }],
      });
      res.status(200).json({ news });
    } catch (error) {
      res.status(500).json({ error: "Error fetching news" });
    }
  }

  public async getNewsById(req: Request, res: Response) {
    try {
      const { id: pk } = req.params;
      const newsItem = await News.findOne({
        where: { id: pk, status: "ACTIVE" },
        include: [{ model: Author, as: "author" }],
      });

      if (newsItem) res.status(200).json({ newsItem });
      else res.status(404).json({ error: "News not found or inactive" });
    } catch (error) {
      res.status(500).json({ error: "Error fetching news" });
    }
  }

  public async createNews(req: Request, res: Response) {
    const { title, content, author_id, status } = req.body;
    try {
      const newNews = await News.create({ title, content, author_id, status });
      res.status(201).json(newNews);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  public async updateNews(req: Request, res: Response) {
    const { id: pk } = req.params;
    const { title, content, author_id, status } = req.body;
    try {
      const newsExist = await News.findOne({
        where: { id: pk, status: "ACTIVE" },
      });

      if (newsExist) {
        await newsExist.update({ title, content, author_id, status });
        res.status(200).json(newsExist);
      } else {
        res.status(404).json({ error: "News not found or inactive" });
      }
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  public async deleteNews(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const newsToDelete = await News.findByPk(id);

      if (newsToDelete) {
        await newsToDelete.destroy();
        res.status(200).json({ message: "News deleted successfully" });
      } else {
        res.status(404).json({ error: "News not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error deleting news" });
    }
  }

  // Borrado lógico
  public async deleteNewsAdv(req: Request, res: Response) {
    try {
      const { id: pk } = req.params;
      const newsToUpdate = await News.findOne({
        where: { id: pk, status: "ACTIVE" },
      });

      if (newsToUpdate) {
        await newsToUpdate.update({ status: "INACTIVE" });
        res.status(200).json({ message: "News marked as inactive" });
      } else {
        res.status(404).json({ error: "News not found or already inactive" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error marking news as inactive" });
    }
  }
}
