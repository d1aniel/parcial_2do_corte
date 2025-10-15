// src/routes/news.routes.ts
import { Application } from "express";
import { NewsController } from "../controllers/DR_news.controller";
import { authMiddleware } from "../middleware/auth";

export class NewsRoutes {
  public newsController: NewsController = new NewsController();

  public routes(app: Application): void {
    // ================== RUTAS PÚBLICAS (SIN AUTENTICACIÓN) ==================
    // app.route("/api/news/public")
    //   .get(this.newsController.getAllNews.bind(this.newsController))
    //   .post(this.newsController.createNews.bind(this.newsController));

    // app.route("/api/news/public/:id")
    //   .get(this.newsController.getNewsById.bind(this.newsController))
    //   .patch(this.newsController.updateNews.bind(this.newsController))
    //   .delete(this.newsController.deleteNews.bind(this.newsController));

    // app.route("/api/news/public/:id/logic")
    //   .delete(this.newsController.deleteNewsAdv.bind(this.newsController));

    // ================== RUTAS CON AUTENTICACIÓN ==================
    app.route("/api/news")
      .get(authMiddleware, this.newsController.getAllNews.bind(this.newsController))
      .post(authMiddleware, this.newsController.createNews.bind(this.newsController));

    app.route("/api/news/:id")
      .get(authMiddleware, this.newsController.getNewsById.bind(this.newsController))
      .patch(authMiddleware, this.newsController.updateNews.bind(this.newsController))
      .delete(authMiddleware, this.newsController.deleteNews.bind(this.newsController));

    app.route("/api/news/:id/logic")
      .delete(authMiddleware, this.newsController.deleteNewsAdv.bind(this.newsController));
  }
}
