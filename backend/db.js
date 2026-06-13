const path = require('path');
const { Pool } = require('pg');
require('dotenv').config({ quiet: true });

const servicesSeed = require('./data/services.json');
const projectsSeed = require('./data/projects.json');
const teamSeed = require('./data/team.json');

const databaseUrl = process.env.DATABASE_URL;
const pgPool = databaseUrl ? new Pool({ connectionString: databaseUrl }) : null;

const dbPath = path.join(__dirname, 'data', 'company.sqlite');
const sqlite = pgPool ? null : new (require('node:sqlite').DatabaseSync)(dbPath);

if (sqlite) {
  sqlite.exec(`
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS services (
      id INTEGER PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      icon TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      category TEXT NOT NULL,
      image TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS team_members (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      role TEXT NOT NULL,
      bio TEXT NOT NULL,
      image TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS contact_messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'new',
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);
}

function tableIsEmpty(tableName) {
  const row = sqlite.prepare(`SELECT COUNT(*) AS count FROM ${tableName}`).get();
  return row.count === 0;
}

function seedServices() {
  if (!tableIsEmpty('services')) return;

  const insert = sqlite.prepare(`
    INSERT INTO services (id, title, description, icon, sort_order)
    VALUES (?, ?, ?, ?, ?)
  `);

  for (const service of servicesSeed) {
    insert.run(service.id, service.title, service.description, service.icon, service.id);
  }
}

function seedProjects() {
  if (!tableIsEmpty('projects')) return;

  const insert = sqlite.prepare(`
    INSERT INTO projects (id, title, description, category, image, sort_order)
    VALUES (?, ?, ?, ?, ?, ?)
  `);

  for (const project of projectsSeed) {
    insert.run(
      project.id,
      project.title,
      project.description,
      project.category,
      project.image,
      project.id
    );
  }
}

function seedTeamMembers() {
  if (!tableIsEmpty('team_members')) return;

  const insert = sqlite.prepare(`
    INSERT INTO team_members (id, name, role, bio, image, sort_order)
    VALUES (?, ?, ?, ?, ?, ?)
  `);

  for (const member of teamSeed) {
    insert.run(member.id, member.name, member.role, member.bio, member.image, member.id);
  }
}

function seedDatabase() {
  seedServices();
  seedProjects();
  seedTeamMembers();
}

if (sqlite) {
  seedDatabase();
}

async function getServices() {
  if (pgPool) {
    const result = await pgPool.query(
      'SELECT id, title, description, icon FROM services ORDER BY sort_order, id'
    );
    return result.rows;
  }

  return sqlite
    .prepare('SELECT id, title, description, icon FROM services ORDER BY sort_order, id')
    .all();
}

async function getProjects() {
  if (pgPool) {
    const result = await pgPool.query(
      'SELECT id, title, description, category, image FROM projects ORDER BY sort_order, id'
    );
    return result.rows;
  }

  return sqlite
    .prepare('SELECT id, title, description, category, image FROM projects ORDER BY sort_order, id')
    .all();
}

async function getTeamMembers() {
  if (pgPool) {
    const result = await pgPool.query(
      'SELECT id, name, role, bio, image FROM team_members ORDER BY sort_order, id'
    );
    return result.rows;
  }

  return sqlite
    .prepare('SELECT id, name, role, bio, image FROM team_members ORDER BY sort_order, id')
    .all();
}

async function createContactMessage({ name, email, subject, message }) {
  if (pgPool) {
    const result = await pgPool.query(
      `
        INSERT INTO contact_messages (name, email, subject, message)
        VALUES ($1, $2, $3, $4)
        RETURNING id
      `,
      [name, email, subject, message]
    );
    return result.rows[0].id;
  }

  const result = sqlite
    .prepare(`
      INSERT INTO contact_messages (name, email, subject, message)
      VALUES (?, ?, ?, ?)
    `)
    .run(name, email, subject, message);

  return result.lastInsertRowid;
}

module.exports = {
  createContactMessage,
  getProjects,
  getServices,
  getTeamMembers,
  isPostgres: Boolean(pgPool),
};
