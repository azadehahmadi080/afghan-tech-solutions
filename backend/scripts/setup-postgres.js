const fs = require('fs');
const path = require('path');
const { Pool } = require('pg');
require('dotenv').config({ quiet: true });

const services = require('../data/services.json');
const projects = require('../data/projects.json');
const teamMembers = require('../data/team.json');

if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL is required. Add it to backend/.env first.');
  process.exit(1);
}

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

async function tableIsEmpty(client, tableName) {
  const result = await client.query(`SELECT COUNT(*)::int AS count FROM ${tableName}`);
  return result.rows[0].count === 0;
}

async function seedServices(client) {
  if (!(await tableIsEmpty(client, 'services'))) return;

  for (const service of services) {
    await client.query(
      `
        INSERT INTO services (id, title, description, icon, sort_order)
        VALUES ($1, $2, $3, $4, $5)
      `,
      [service.id, service.title, service.description, service.icon, service.id]
    );
  }
}

async function seedProjects(client) {
  if (!(await tableIsEmpty(client, 'projects'))) return;

  for (const project of projects) {
    await client.query(
      `
        INSERT INTO projects (id, title, description, category, image, sort_order)
        VALUES ($1, $2, $3, $4, $5, $6)
      `,
      [project.id, project.title, project.description, project.category, project.image, project.id]
    );
  }
}

async function seedTeamMembers(client) {
  if (!(await tableIsEmpty(client, 'team_members'))) return;

  for (const member of teamMembers) {
    await client.query(
      `
        INSERT INTO team_members (id, name, role, bio, image, sort_order)
        VALUES ($1, $2, $3, $4, $5, $6)
      `,
      [member.id, member.name, member.role, member.bio, member.image, member.id]
    );
  }
}

async function main() {
  const schema = fs.readFileSync(path.join(__dirname, '..', 'schema.sql'), 'utf8');
  const client = await pool.connect();

  try {
    await client.query('BEGIN');
    await client.query(schema);
    await seedServices(client);
    await seedProjects(client);
    await seedTeamMembers(client);
    await client.query('COMMIT');
    console.log('PostgreSQL database is ready.');
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
    await pool.end();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
