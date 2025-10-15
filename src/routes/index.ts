import { UserRoutes } from "./authorization/user";
import { RoleRoutes } from "./authorization/role";
import { RoleUserRoutes } from "./authorization/role_user";
import { ResourceRoutes } from "./authorization/resource";
import { RefreshTokenRoutes } from "./authorization/refresh_token";
import { ResourceRoleRoutes } from "./authorization/resourceRole";
import { AuthorRoutes } from "./DR_author";
import { NewsRoutes } from "./DR_news";
import { Application } from "express";
import {AuthRoutes} from "./authorization/auth";

export class Routes {
  public userRoutes: UserRoutes = new UserRoutes();
  public roleRoutes: RoleRoutes = new RoleRoutes();
  public roleUserRoutes: RoleUserRoutes = new RoleUserRoutes();
  public resourceRoutes: ResourceRoutes = new ResourceRoutes();
  public refreshTokenRoutes: RefreshTokenRoutes = new RefreshTokenRoutes();
  public resourceRoleRoutes: ResourceRoleRoutes = new ResourceRoleRoutes();
  public authorRoutes: AuthorRoutes = new AuthorRoutes();
  public newsRoutes: NewsRoutes = new NewsRoutes();
    public authRoutes: AuthRoutes = new AuthRoutes();

  public routes(app: Application): void {
    // Rutas de autorización
    this.userRoutes.routes(app);
    this.roleRoutes.routes(app);
    this.roleUserRoutes.routes(app);
    this.resourceRoutes.routes(app);
    this.refreshTokenRoutes.routes(app);
    this.resourceRoleRoutes.routes(app);
    this.authRoutes.routes(app);

    // Rutas de DR_news
    this.authorRoutes.routes(app);
    this.newsRoutes.routes(app);
  }
}   
