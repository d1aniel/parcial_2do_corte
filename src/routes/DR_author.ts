import { Application } from "express";
import { AuthorController } from "../controllers/DR_authors.controller";
import { authMiddleware } from "../middleware/auth";

export class AuthorRoutes {
  public authorController: AuthorController = new AuthorController();

  public routes(app: Application): void {
    // ================== RUTAS PÚBLICAS (SIN AUTENTICACIÓN) ==================
    // app.route("/api/authors/public")
    //   .get(this.authorController.getAllAuthors.bind(this.authorController))
    //   .post(this.authorController.createAuthor.bind(this.authorController));

    // app.route("/api/authors/public/:id")
    //   .get(this.authorController.getAuthorById.bind(this.authorController))
    //   .patch(this.authorController.updateAuthor.bind(this.authorController))
    //   .delete(this.authorController.deleteAuthor.bind(this.authorController));

    // app.route("/api/authors/public/:id/logic")
    //   .delete(this.authorController.deleteAuthorAdv.bind(this.authorController));

    // ================== RUTAS CON AUTENTICACIÓN ==================
    app.route("/api/authors")
      .get(authMiddleware, this.authorController.getAllAuthors.bind(this.authorController))
      .post(authMiddleware, this.authorController.createAuthor.bind(this.authorController));

    app.route("/api/authors/:id")
      .get(authMiddleware, this.authorController.getAuthorById.bind(this.authorController))
      .patch(authMiddleware, this.authorController.updateAuthor.bind(this.authorController))
      .delete(authMiddleware, this.authorController.deleteAuthor.bind(this.authorController));

    app.route("/api/authors/:id/logic")
      .delete(authMiddleware, this.authorController.deleteAuthorAdv.bind(this.authorController));
  }
}
