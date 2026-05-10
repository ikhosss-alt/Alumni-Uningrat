<?php

declare(strict_types=1);

function e(?string $value): string
{
    return htmlspecialchars((string) $value, ENT_QUOTES, 'UTF-8');
}

function redirect(string $path): never
{
    header('Location: ' . $path);
    exit;
}

function currentUser(): ?array
{
    return $_SESSION['user'] ?? null;
}

function requireRole(string $role): array
{
    $user = currentUser();
    if (!$user || ($user['role'] ?? null) !== $role) {
        redirect('?page=login');
    }

    return $user;
}

function flash(?string $message = null, string $type = 'success'): ?array
{
    if ($message !== null) {
        $_SESSION['flash'] = ['message' => $message, 'type' => $type];
        return null;
    }

    if (!isset($_SESSION['flash'])) {
        return null;
    }

    $flash = $_SESSION['flash'];
    unset($_SESSION['flash']);

    return $flash;
}

function stats(PDO $pdo): array
{
    $total = (int) $pdo->query('SELECT COUNT(*) FROM alumni')->fetchColumn();
    $working = (int) $pdo->query("SELECT COUNT(*) FROM tracer_study WHERE employment_status = 'Bekerja'")->fetchColumn();
    $fits = (int) $pdo->query("SELECT COUNT(*) FROM forward_results WHERE result_category = 'Bekerja Sesuai Bidang'")->fetchColumn();
    $notFits = (int) $pdo->query("SELECT COUNT(*) FROM forward_results WHERE result_category = 'Bekerja Tidak Sesuai Bidang'")->fetchColumn();

    return [
        'total' => $total,
        'working' => $working,
        'notWorking' => max(0, $total - $working),
        'fits' => $fits,
        'notFits' => $notFits,
    ];
}

function allAlumni(PDO $pdo): array
{
    return $pdo->query('SELECT * FROM alumni ORDER BY graduation_year DESC, name ASC')->fetchAll();
}

function alumniWithLatestTracer(PDO $pdo, string $nim): ?array
{
    $statement = $pdo->prepare('SELECT * FROM alumni WHERE nim = :nim');
    $statement->execute(['nim' => $nim]);
    $alumni = $statement->fetch();

    if (!$alumni) {
        return null;
    }

    $trace = $pdo->prepare('SELECT * FROM tracer_study WHERE alumni_id = :nim ORDER BY created_at DESC LIMIT 1');
    $trace->execute(['nim' => $nim]);
    $alumni['tracer'] = $trace->fetch() ?: null;

    $forward = $pdo->prepare('SELECT * FROM forward_results WHERE alumni_id = :nim ORDER BY analyzed_at DESC LIMIT 1');
    $forward->execute(['nim' => $nim]);
    $alumni['forward'] = $forward->fetch() ?: null;

    return $alumni;
}

function forwardChaining(PDO $pdo, string $alumniId, string $employmentStatus, string $position, string $field): array
{
    if ($employmentStatus !== 'Bekerja') {
        return [
            'category' => 'Belum Bekerja',
            'reasoning' => 'Alumni saat ini berstatus belum bekerja atau sedang mencari peluang.',
        ];
    }

    $statement = $pdo->prepare('SELECT major FROM alumni WHERE nim = :nim');
    $statement->execute(['nim' => $alumniId]);
    $major = (string) ($statement->fetchColumn() ?: '');

    $normalizedMajor = strtolower($major);
    $normalizedField = strtolower($field);
    $normalizedPosition = strtolower($position);

    $isRelated = $normalizedMajor !== '' && (
        str_contains($normalizedField, $normalizedMajor)
        || str_contains($normalizedPosition, $normalizedMajor)
        || str_contains($normalizedMajor, $normalizedField)
    );

    if ($isRelated) {
        return [
            'category' => 'Bekerja Sesuai Bidang',
            'reasoning' => "Alumni bekerja di bidang {$field} yang selaras dengan program studi {$major}.",
        ];
    }

    return [
        'category' => 'Bekerja Tidak Sesuai Bidang',
        'reasoning' => "Alumni bekerja di bidang {$field}, namun belum langsung selaras dengan program studi {$major}.",
    ];
}
