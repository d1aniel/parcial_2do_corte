import { faker } from "@faker-js/faker/locale/es";
import { Transaction } from "sequelize";
import { sequelize } from "../database/db";
import { Author, AuthorI } from "../models/DR_authors";
import { News, NewsI } from "../models/DR_news";
import "../models/associations";

faker.seed(42);

const AUTHOR_STATUS = ["ACTIVE", "INACTIVE"] as const;
const NEWS_STATUS = ["ACTIVE", "INACTIVE"] as const;
const usedAuthorEmails = new Set<string>();

/** Helper: convierte texto a un slug simple para emails */
const slugify = (str: string) =>
  str
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // quita tildes
    .replace(/[^a-zA-Z0-9]/g, ".")
    .replace(/\.+/g, ".")
    .replace(/(^\.|\.$)/g, "")
    .toLowerCase();

/** Construye un email único usando provider drnews.com */
const buildUniqueAuthorEmail = (firstName: string, lastName: string): string => {
  const base = `${slugify(firstName)}.${slugify(lastName)}` || faker.internet.username();
  let email = `${base}@drnews.com`;
  let suffix = 1;
  while (usedAuthorEmails.has(email)) {
    email = `${base}${suffix}@drnews.com`;
    suffix += 1;
  }
  usedAuthorEmails.add(email);
  return email;
};

async function createAuthors(transaction: Transaction, count = 50): Promise<Author[]> {
  const authors: Author[] = [];

  for (let i = 0; i < count; i++) {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const authorPayload: AuthorI = {
      name: `${firstName} ${lastName}`,
      email: buildUniqueAuthorEmail(firstName, lastName),
      bio: faker.lorem.paragraph(),
      status: faker.helpers.arrayElement(AUTHOR_STATUS),
    };

    const author = await Author.create(authorPayload as any, { transaction });
    authors.push(author);
  }

  return authors;
}

/**
 * Crea exactamente `totalNews` noticias y las asigna aleatoriamente
 * entre los autores provistos.
 */
async function createNews(
  transaction: Transaction,
  authors: Author[],
  totalNews = 50,
): Promise<News[]> {
  const newsCollection: News[] = [];

  if (authors.length === 0) return newsCollection;

  for (let i = 0; i < totalNews; i++) {
    const author = faker.helpers.arrayElement(authors);

    const title = faker.lorem.sentence();
    const abstractSentenceCount = faker.number.int({ min: 1, max: 3 });
    const abstract = faker.lorem.sentences(abstractSentenceCount);
    const paragraphCount = faker.number.int({ min: 2, max: 6 });
    const content = faker.lorem.paragraphs(paragraphCount, "\n\n");

    const newsPayload: NewsI = {
      title,
      content: `${abstract}\n\n${content}`,
      author_id: author.id,
      status: faker.helpers.arrayElement(NEWS_STATUS),
    };

    const news = await News.create(newsPayload as any, { transaction });
    newsCollection.push(news);
  }

  return newsCollection;
}

async function createFakeData(): Promise<void> {
  console.log("📰 Iniciando creación de datos falsos para DR_authors y DR_news...");

  try {
    await sequelize.authenticate();
    console.log("🔌 Conexión DB OK");

    const transaction = await sequelize.transaction();

    try {
      const NUM_AUTHORS = 50;
      const NUM_NEWS = 50;

      const authors = await createAuthors(transaction, NUM_AUTHORS);
      const news = await createNews(transaction, authors, NUM_NEWS);

      await transaction.commit();
      console.log(`✅ Creado ${authors.length} autores y ${news.length} noticias.`);
    } catch (error) {
      await transaction.rollback();
      console.error("❌ Error dentro de la transacción:", error);
    }
  } catch (error) {
    console.error("❌ Error conectando a la base de datos:", error);
  } finally {
    await sequelize.close();
    console.log("🔒 Conexión DB cerrada");
  }
}

createFakeData().catch((error) => {
  console.error("Error ejecutando seedFakeData:", error);
});
