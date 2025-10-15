import { Author } from "./DR_authors";
import { News } from "./DR_news";
import { User } from "./authorization/user";
import { RefreshToken } from "./authorization/refreshToken";
import { RoleUser } from "./authorization/roleUser";
import { Role } from "./authorization/role";
import { Resource } from "./authorization/resource";
import { ResourceRole } from "./authorization/resourceRole";

// Asociaciones
Author.hasMany(News, {
  sourceKey: "id",
  foreignKey: "author_id",
});

News.belongsTo(Author, {
  foreignKey: "author_id",
  targetKey: "id",
});

User.hasMany(RefreshToken, {
  foreignKey: 'user_id',
  sourceKey: "id",
});
RefreshToken.belongsTo(User, {
  foreignKey: 'user_id',
  targetKey: "id",
});

Resource.hasMany(ResourceRole, {
  foreignKey: "resource_id",
  sourceKey: "id",
});
ResourceRole.belongsTo(Resource, {
  foreignKey: "resource_id",
  targetKey: "id",
});

Role.hasMany(ResourceRole, {
  foreignKey: "role_id",
  sourceKey: "id",
});
ResourceRole.belongsTo(Role, {
  foreignKey: "role_id",
  targetKey: "id",
});

Role.hasMany(RoleUser, {
  foreignKey: 'role_id',
  sourceKey: "id",
});
RoleUser.belongsTo(Role, {
  foreignKey: 'role_id',
  targetKey: "id",
});

User.hasMany(RoleUser, {
  foreignKey: 'user_id',
  sourceKey: "id",
});
RoleUser.belongsTo(User, {
  foreignKey: 'user_id',
  targetKey: "id",
});
export { Author, News };
