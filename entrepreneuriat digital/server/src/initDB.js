const pool = require('./db');

const initDB = async () => {
  try {
    // ── Utilisateurs ─────────────────────────────────────────────────────────
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id          SERIAL PRIMARY KEY,
        name        VARCHAR(100) NOT NULL,
        email       VARCHAR(150) UNIQUE NOT NULL,
        password    VARCHAR(255) NOT NULL,
        role        VARCHAR(20)  NOT NULL DEFAULT 'user',
        location    VARCHAR(100) DEFAULT '',
        sector      VARCHAR(100) DEFAULT '',
        bio         TEXT         DEFAULT '',
        join_date   VARCHAR(50)  DEFAULT '',
        created_at  TIMESTAMP    DEFAULT NOW(),
        updated_at  TIMESTAMP    DEFAULT NOW()
      );
    `);

    // ── Projets ───────────────────────────────────────────────────────────────
    await pool.query(`
      CREATE TABLE IF NOT EXISTS projects (
        id           SERIAL PRIMARY KEY,
        title        VARCHAR(200) NOT NULL,
        description  TEXT NOT NULL,
        sector       VARCHAR(100) NOT NULL,
        location     VARCHAR(100) DEFAULT '',
        author_name  VARCHAR(100) NOT NULL,
        goal         BIGINT NOT NULL DEFAULT 0,
        raised       BIGINT NOT NULL DEFAULT 0,
        days_left    INTEGER NOT NULL DEFAULT 30,
        status       VARCHAR(20) NOT NULL DEFAULT 'review'
                     CHECK (status IN ('submitted','review','funded','rejected')),
        visible      BOOLEAN NOT NULL DEFAULT true,
        created_at   TIMESTAMP DEFAULT NOW(),
        updated_at   TIMESTAMP DEFAULT NOW()
      );
    `);

    // ── Financements ──────────────────────────────────────────────────────────
    await pool.query(`
      CREATE TABLE IF NOT EXISTS funding (
        id           SERIAL PRIMARY KEY,
        title        VARCHAR(200) NOT NULL,
        organization VARCHAR(150) NOT NULL,
        type         VARCHAR(30) NOT NULL
                     CHECK (type IN ('grant','investor','call')),
        amount       VARCHAR(100) NOT NULL,
        deadline     VARCHAR(100) NOT NULL,
        sector       VARCHAR(100) NOT NULL,
        description  TEXT NOT NULL,
        link         VARCHAR(500) DEFAULT '#',
        visible      BOOLEAN NOT NULL DEFAULT true,
        created_at   TIMESTAMP DEFAULT NOW(),
        updated_at   TIMESTAMP DEFAULT NOW()
      );
    `);

    // ── Formations ────────────────────────────────────────────────────────────
    await pool.query(`
      CREATE TABLE IF NOT EXISTS formations (
        id           SERIAL PRIMARY KEY,
        title        VARCHAR(200) NOT NULL,
        instructor   VARCHAR(150) NOT NULL,
        duration     VARCHAR(50)  NOT NULL,
        lessons      INTEGER      NOT NULL DEFAULT 1,
        students     INTEGER      NOT NULL DEFAULT 0,
        level        VARCHAR(30)  NOT NULL DEFAULT 'Débutant',
        category     VARCHAR(100) NOT NULL,
        price        INTEGER      NOT NULL DEFAULT 0,
        free         BOOLEAN      NOT NULL DEFAULT true,
        topics       TEXT[]       NOT NULL DEFAULT '{}',
        visible      BOOLEAN      NOT NULL DEFAULT true,
        created_at   TIMESTAMP DEFAULT NOW(),
        updated_at   TIMESTAMP DEFAULT NOW()
      );
    `);

    console.log('✅ Tables créées ou déjà existantes.');
  } catch (err) {
    console.error('❌ Erreur init DB :', err.message);
    throw err;
  }
};

module.exports = initDB;
