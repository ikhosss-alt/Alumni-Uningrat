<?php

declare(strict_types=1);

function database(): PDO
{
    static $pdo = null;

    if ($pdo instanceof PDO) {
        return $pdo;
    }

    $dataDir = dirname(__DIR__) . '/data';
    if (!is_dir($dataDir)) {
        mkdir($dataDir, 0775, true);
    }

    $pdo = new PDO('sqlite:' . $dataDir . '/alumni_uningrat.sqlite');
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);

    migrateDatabase($pdo);
    seedDefaultAdmin($pdo);

    return $pdo;
}

function migrateDatabase(PDO $pdo): void
{
    $pdo->exec(<<<SQL
        CREATE TABLE IF NOT EXISTS admins (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL,
            name TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS alumni (
            nim TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            gender TEXT NOT NULL,
            faculty TEXT NOT NULL,
            major TEXT NOT NULL,
            graduation_year INTEGER NOT NULL,
            gpa REAL NOT NULL,
            email TEXT UNIQUE NOT NULL,
            phone TEXT,
            password TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS tracer_study (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            alumni_id TEXT NOT NULL,
            employment_status TEXT NOT NULL,
            company TEXT,
            position TEXT,
            field TEXT,
            salary REAL,
            waiting_time INTEGER,
            created_at TEXT DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY(alumni_id) REFERENCES alumni(nim)
        );

        CREATE TABLE IF NOT EXISTS forward_results (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            alumni_id TEXT NOT NULL,
            result_category TEXT NOT NULL,
            reasoning TEXT NOT NULL,
            analyzed_at TEXT DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY(alumni_id) REFERENCES alumni(nim)
        );
    SQL);
}

function seedDefaultAdmin(PDO $pdo): void
{
    $statement = $pdo->prepare('SELECT COUNT(*) FROM admins WHERE username = :username');
    $statement->execute(['username' => 'admin']);

    if ((int) $statement->fetchColumn() === 0) {
        $insert = $pdo->prepare('INSERT INTO admins (username, password, name) VALUES (:username, :password, :name)');
        $insert->execute([
            'username' => 'admin',
            'password' => password_hash('admin123', PASSWORD_DEFAULT),
            'name' => 'Super Admin',
        ]);
    }
}
