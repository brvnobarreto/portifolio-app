-- Schema for the Portifolio App database.
-- Idempotent: safe to run multiple times.

CREATE TABLE IF NOT EXISTS profile (
  id            INT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  name          VARCHAR(120)  NOT NULL,
  headline      VARCHAR(180)  NOT NULL,
  bio           TEXT          NOT NULL,
  location      VARCHAR(120)  NULL,
  email         VARCHAR(180)  NULL,
  github_url    VARCHAR(255)  NULL,
  linkedin_url  VARCHAR(255)  NULL,
  avatar_url    VARCHAR(255)  NULL,
  updated_at    TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS skills (
  id          INT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  name        VARCHAR(80)  NOT NULL,
  category    VARCHAR(60)  NOT NULL DEFAULT 'other',
  level       TINYINT UNSIGNED NOT NULL DEFAULT 3,
  sort_order  INT NOT NULL DEFAULT 0,
  created_at  TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_skill_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS projects (
  id            INT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  title         VARCHAR(160)  NOT NULL,
  slug          VARCHAR(180)  NOT NULL,
  description   TEXT          NOT NULL,
  tech_stack    JSON          NULL,
  repo_url      VARCHAR(255)  NULL,
  live_url      VARCHAR(255)  NULL,
  image_url     VARCHAR(255)  NULL,
  featured      BOOLEAN       NOT NULL DEFAULT FALSE,
  sort_order    INT           NOT NULL DEFAULT 0,
  created_at    TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_project_slug (slug)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS experiences (
  id           INT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  role         VARCHAR(160)  NOT NULL,
  company      VARCHAR(160)  NOT NULL,
  description  TEXT          NULL,
  start_date   DATE          NOT NULL,
  end_date     DATE          NULL,
  is_current   BOOLEAN       NOT NULL DEFAULT FALSE,
  sort_order   INT           NOT NULL DEFAULT 0,
  created_at   TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS contact_messages (
  id          INT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  name        VARCHAR(120)  NOT NULL,
  email       VARCHAR(180)  NOT NULL,
  message     TEXT          NOT NULL,
  created_at  TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
