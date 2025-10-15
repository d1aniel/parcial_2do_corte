import { Request, Response } from "express";
import { Author, AuthorI } from "../models/DR_authors";

export class AuthorController {
  public async getAllAuthors(req: Request, res: Response) {
    try {
      const authors: AuthorI[] = await Author.findAll({
        where: { status: "ACTIVE" },
      });
      res.status(200).json({ authors });
    } catch (error) {
      res.status(500).json({ error: "Error fetching authors" });
    }
  }

  public async getAuthorById(req: Request, res: Response) {
    try {
      const { id: pk } = req.params;
      const author = await Author.findOne({
        where: { id: pk, status: "ACTIVE" },
      });

      if (author) res.status(200).json({ author });
      else res.status(404).json({ error: "Author not found or inactive" });
    } catch (error) {
      res.status(500).json({ error: "Error fetching author" });
    }
  }

  public async createAuthor(req: Request, res: Response) {
    const { name, email, bio, status } = req.body;
    try {
      const newAuthor = await Author.create({ name, email, bio, status });
      res.status(201).json(newAuthor);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  public async updateAuthor(req: Request, res: Response) {
    const { id: pk } = req.params;
    const { name, email, bio, status } = req.body;
    try {
      const authorExist = await Author.findOne({
        where: { id: pk, status: "ACTIVE" },
      });

      if (authorExist) {
        await authorExist.update({ name, email, bio, status });
        res.status(200).json(authorExist);
      } else {
        res.status(404).json({ error: "Author not found or inactive" });
      }
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  public async deleteAuthor(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const authorToDelete = await Author.findByPk(id);

      if (authorToDelete) {
        await authorToDelete.destroy();
        res.status(200).json({ message: "Author deleted successfully" });
      } else {
        res.status(404).json({ error: "Author not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error deleting author" });
    }
  }

  // Borrado lógico
  public async deleteAuthorAdv(req: Request, res: Response) {
    try {
      const { id: pk } = req.params;
      const authorToUpdate = await Author.findOne({
        where: { id: pk, status: "ACTIVE" },
      });

      if (authorToUpdate) {
        await authorToUpdate.update({ status: "INACTIVE" });
        res.status(200).json({ message: "Author marked as inactive" });
      } else {
        res.status(404).json({ error: "Author not found or already inactive" });
      }
    } catch (error) {
      res.status(500).json({ error: "Error marking author as inactive" });
    }
  }
}
