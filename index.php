<?php

declare(strict_types=1);

session_start();

require __DIR__ . '/config/database.php';
require __DIR__ . '/includes/helpers.php';

$pdo = database();
$page = $_GET['page'] ?? 'home';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $action = $_POST['action'] ?? '';

    if ($action === 'login') {
        $role = $_POST['role'] ?? 'alumni';
        $username = trim((string) ($_POST['username'] ?? ''));
        $password = (string) ($_POST['password'] ?? '');

        if ($role === 'admin') {
            $statement = $pdo->prepare('SELECT * FROM admins WHERE username = :username');
            $statement->execute(['username' => $username]);
            $admin = $statement->fetch();

            if ($admin && password_verify($password, $admin['password'])) {
                $_SESSION['user'] = [
                    'id' => $admin['id'],
                    'name' => $admin['name'],
                    'username' => $admin['username'],
                    'role' => 'admin',
                ];
                redirect('?page=admin');
            }
        } else {
            $statement = $pdo->prepare('SELECT * FROM alumni WHERE nim = :nim');
            $statement->execute(['nim' => $username]);
            $alumni = $statement->fetch();

            if ($alumni && password_verify($password, $alumni['password'])) {
                $_SESSION['user'] = [
                    'id' => $alumni['nim'],
                    'name' => $alumni['name'],
                    'nim' => $alumni['nim'],
                    'role' => 'alumni',
                ];
                redirect('?page=alumni');
            }
        }

        flash('Username/NIM atau password tidak sesuai.', 'error');
        redirect('?page=login');
    }

    if ($action === 'register') {
        try {
            $statement = $pdo->prepare(<<<SQL
                INSERT INTO alumni (nim, name, gender, faculty, major, graduation_year, gpa, email, phone, password)
                VALUES (:nim, :name, :gender, :faculty, :major, :graduation_year, :gpa, :email, :phone, :password)
            SQL);
            $statement->execute([
                'nim' => trim((string) $_POST['nim']),
                'name' => trim((string) $_POST['name']),
                'gender' => (string) $_POST['gender'],
                'faculty' => (string) $_POST['faculty'],
                'major' => (string) $_POST['major'],
                'graduation_year' => (int) $_POST['graduation_year'],
                'gpa' => (float) $_POST['gpa'],
                'email' => trim((string) $_POST['email']),
                'phone' => trim((string) ($_POST['phone'] ?? '')),
                'password' => password_hash((string) $_POST['password'], PASSWORD_DEFAULT),
            ]);
            flash('Registrasi berhasil. Silakan login sebagai alumni.');
            redirect('?page=login');
        } catch (Throwable $error) {
            flash('Registrasi gagal: ' . $error->getMessage(), 'error');
            redirect('?page=register');
        }
    }

    if ($action === 'delete_alumni') {
        requireRole('admin');
        $nim = (string) $_POST['nim'];
        $pdo->prepare('DELETE FROM forward_results WHERE alumni_id = :nim')->execute(['nim' => $nim]);
        $pdo->prepare('DELETE FROM tracer_study WHERE alumni_id = :nim')->execute(['nim' => $nim]);
        $pdo->prepare('DELETE FROM alumni WHERE nim = :nim')->execute(['nim' => $nim]);
        flash('Data alumni berhasil dihapus.');
        redirect('?page=admin&tab=alumni');
    }

    if ($action === 'save_tracer') {
        $user = requireRole('alumni');
        $alumniId = $user['nim'];
        $employmentStatus = (string) $_POST['employment_status'];
        $company = trim((string) ($_POST['company'] ?? ''));
        $position = trim((string) ($_POST['position'] ?? ''));
        $field = trim((string) ($_POST['field'] ?? ''));
        $salary = $_POST['salary'] !== '' ? (float) $_POST['salary'] : null;
        $waitingTime = $_POST['waiting_time'] !== '' ? (int) $_POST['waiting_time'] : null;

        $pdo->beginTransaction();
        $statement = $pdo->prepare(<<<SQL
            INSERT INTO tracer_study (alumni_id, employment_status, company, position, field, salary, waiting_time)
            VALUES (:alumni_id, :employment_status, :company, :position, :field, :salary, :waiting_time)
        SQL);
        $statement->execute([
            'alumni_id' => $alumniId,
            'employment_status' => $employmentStatus,
            'company' => $company,
            'position' => $position,
            'field' => $field,
            'salary' => $salary,
            'waiting_time' => $waitingTime,
        ]);

        $result = forwardChaining($pdo, $alumniId, $employmentStatus, $position, $field);
        $forward = $pdo->prepare(<<<SQL
            INSERT INTO forward_results (alumni_id, result_category, reasoning)
            VALUES (:alumni_id, :result_category, :reasoning)
        SQL);
        $forward->execute([
            'alumni_id' => $alumniId,
            'result_category' => $result['category'],
            'reasoning' => $result['reasoning'],
        ]);
        $pdo->commit();

        flash('Tracer study berhasil disimpan dan dianalisis.');
        redirect('?page=alumni');
    }
}

if ($page === 'logout') {
    session_destroy();
    redirect('?page=home');
}

$flash = flash();
$user = currentUser();

function renderHeader(string $title): void
{
    global $user;
    ?>
    <!doctype html>
    <html lang="id">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title><?= e($title) ?> - Alumni UNINGRAT</title>
        <link rel="stylesheet" href="assets/css/style.css">
    </head>
    <body>
        <header class="site-header">
            <a class="brand" href="?page=home">
                <span class="brand-icon">🎓</span>
                <span>Alumni UNINGRAT</span>
            </a>
            <button class="menu-toggle" type="button" data-menu-toggle>Menu</button>
            <nav class="site-nav" data-site-nav>
                <a href="?page=home">Beranda</a>
                <?php if ($user): ?>
                    <a href="?page=<?= e($user['role']) ?>">Dashboard</a>
                    <a href="?page=logout">Keluar</a>
                <?php else: ?>
                    <a href="?page=login">Login</a>
                    <a class="button button-small" href="?page=register">Daftar</a>
                <?php endif; ?>
            </nav>
        </header>
        <main>
    <?php
}

function renderFooter(): void
{
    ?>
        </main>
        <footer class="site-footer">
            <p>&copy; <?= date('Y') ?> Alumni UNINGRAT. Aplikasi disusun dengan PHP, CSS, dan JavaScript.</p>
        </footer>
        <script src="assets/js/app.js"></script>
    </body>
    </html>
    <?php
}

renderHeader(match ($page) {
    'login' => 'Login',
    'register' => 'Registrasi',
    'admin' => 'Dashboard Admin',
    'alumni' => 'Dashboard Alumni',
    default => 'Portal Tracer Study',
});

if ($flash): ?>
    <div class="flash flash-<?= e($flash['type']) ?>"><?= e($flash['message']) ?></div>
<?php endif;

if ($page === 'home'): ?>
    <section class="hero">
        <div class="hero-copy">
            <p class="eyebrow">Portal Tracer Study</p>
            <h1>Sistem Informasi Alumni Universitas Integritas Nusantara</h1>
            <p>Kelola data alumni, pantau status pekerjaan, dan lakukan analisis kesesuaian bidang kerja menggunakan metode forward chaining.</p>
            <div class="hero-actions">
                <a class="button" href="?page=register">Daftar Alumni</a>
                <a class="button button-secondary" href="?page=login">Masuk Portal</a>
            </div>
        </div>
        <div class="hero-card">
            <h2>Akun Admin Default</h2>
            <p>Username: <strong>admin</strong></p>
            <p>Password: <strong>admin123</strong></p>
        </div>
    </section>
<?php elseif ($page === 'login'): ?>
    <section class="auth-card">
        <h1>Login Portal</h1>
        <form method="post" class="form-grid single">
            <input type="hidden" name="action" value="login">
            <label>Peran
                <select name="role">
                    <option value="alumni">Alumni</option>
                    <option value="admin">Admin</option>
                </select>
            </label>
            <label>Username / NIM
                <input name="username" required placeholder="admin atau NIM alumni">
            </label>
            <label>Password
                <input type="password" name="password" required placeholder="Masukkan password">
            </label>
            <button class="button" type="submit">Masuk</button>
            <p>Belum punya akun? <a href="?page=register">Registrasi alumni</a></p>
        </form>
    </section>
<?php elseif ($page === 'register'): ?>
    <section class="panel wide">
        <h1>Formulir Registrasi Alumni</h1>
        <form method="post" class="form-grid">
            <input type="hidden" name="action" value="register">
            <label>NIM<input name="nim" required placeholder="12345678"></label>
            <label>Nama Lengkap<input name="name" required placeholder="Nama alumni"></label>
            <label>Jenis Kelamin
                <select name="gender"><option>Laki-laki</option><option>Perempuan</option></select>
            </label>
            <label>Fakultas
                <select name="faculty">
                    <option>Ekonomi dan Bisnis</option><option>Teknik dan Ilmu Komputer</option><option>Hukum dan Ilmu Politik</option><option>Keguruan dan Ilmu Pendidikan</option>
                </select>
            </label>
            <label>Program Studi
                <select name="major"><option>Informatika</option><option>Sistem Informasi</option><option>Manajemen</option><option>Akuntansi</option><option>Hukum</option></select>
            </label>
            <label>Tahun Lulus<input type="number" name="graduation_year" required min="1990" max="2100"></label>
            <label>IPK<input type="number" step="0.01" name="gpa" required min="0" max="4"></label>
            <label>Email<input type="email" name="email" required placeholder="nama@email.com"></label>
            <label>Nomor HP<input name="phone" placeholder="08xxxxxxxxxx"></label>
            <label>Password<input type="password" name="password" required minlength="6"></label>
            <button class="button full" type="submit">Daftar Akun Alumni</button>
        </form>
    </section>
<?php elseif ($page === 'admin'):
    requireRole('admin');
    $tab = $_GET['tab'] ?? 'dashboard';
    $stats = stats($pdo);
    $alumniList = allAlumni($pdo);
    ?>
    <section class="dashboard">
        <aside class="sidebar">
            <h2>Admin</h2>
            <a href="?page=admin">Dashboard</a>
            <a href="?page=admin&tab=alumni">Data Alumni</a>
            <a href="?page=admin&tab=reports">Laporan</a>
            <a href="?page=logout">Keluar</a>
        </aside>
        <div class="content">
            <h1>Dashboard Admin</h1>
            <div class="stats-grid">
                <article><span><?= $stats['total'] ?></span><p>Total Alumni</p></article>
                <article><span><?= $stats['working'] ?></span><p>Sudah Bekerja</p></article>
                <article><span><?= $stats['notWorking'] ?></span><p>Belum Bekerja</p></article>
                <article><span><?= $stats['fits'] ?></span><p>Sesuai Bidang</p></article>
                <article><span><?= $stats['notFits'] ?></span><p>Tidak Sesuai</p></article>
            </div>
            <?php if ($tab === 'reports'): ?>
                <section class="panel report-panel">
                    <div class="panel-head">
                        <h2>Laporan Alumni</h2>
                        <button class="button button-secondary" type="button" data-print>Print</button>
                    </div>
                    <?php include __DIR__ . '/includes/table-alumni.php'; ?>
                </section>
            <?php else: ?>
                <section class="panel">
                    <div class="panel-head"><h2>Data Alumni</h2><input data-table-search placeholder="Cari alumni..."></div>
                    <?php include __DIR__ . '/includes/table-alumni.php'; ?>
                </section>
            <?php endif; ?>
        </div>
    </section>
<?php elseif ($page === 'alumni'):
    $user = requireRole('alumni');
    $alumni = alumniWithLatestTracer($pdo, $user['nim']);
    ?>
    <section class="dashboard alumni-dashboard">
        <aside class="sidebar">
            <h2>Alumni</h2>
            <a href="?page=alumni">Profil & Tracer</a>
            <a href="?page=logout">Keluar</a>
        </aside>
        <div class="content">
            <h1>Halo, <?= e($alumni['name'] ?? '') ?></h1>
            <div class="profile-grid">
                <section class="panel">
                    <h2>Profil Alumni</h2>
                    <dl class="profile-list">
                        <dt>NIM</dt><dd><?= e($alumni['nim'] ?? '') ?></dd>
                        <dt>Program Studi</dt><dd><?= e($alumni['major'] ?? '') ?></dd>
                        <dt>Fakultas</dt><dd><?= e($alumni['faculty'] ?? '') ?></dd>
                        <dt>Tahun Lulus</dt><dd><?= e((string) ($alumni['graduation_year'] ?? '')) ?></dd>
                        <dt>IPK</dt><dd><?= e((string) ($alumni['gpa'] ?? '')) ?></dd>
                    </dl>
                </section>
                <section class="panel highlight">
                    <h2>Hasil Forward Chaining</h2>
                    <?php if (!empty($alumni['forward'])): ?>
                        <strong><?= e($alumni['forward']['result_category']) ?></strong>
                        <p><?= e($alumni['forward']['reasoning']) ?></p>
                    <?php else: ?>
                        <p>Belum ada analisis. Isi tracer study terlebih dahulu.</p>
                    <?php endif; ?>
                </section>
            </div>
            <section class="panel wide">
                <h2>Isi Tracer Study</h2>
                <form method="post" class="form-grid">
                    <input type="hidden" name="action" value="save_tracer">
                    <label>Status Pekerjaan
                        <select name="employment_status" data-employment-status>
                            <option>Bekerja</option><option>Belum Bekerja</option><option>Wirausaha</option>
                        </select>
                    </label>
                    <label>Perusahaan<input name="company" placeholder="Nama perusahaan"></label>
                    <label>Posisi<input name="position" placeholder="Contoh: Web Developer"></label>
                    <label>Bidang Kerja<input name="field" placeholder="Contoh: Informatika"></label>
                    <label>Gaji<input type="number" name="salary" min="0" placeholder="Opsional"></label>
                    <label>Masa Tunggu (bulan)<input type="number" name="waiting_time" min="0" placeholder="0"></label>
                    <button class="button full" type="submit">Simpan Tracer Study</button>
                </form>
            </section>
        </div>
    </section>
<?php else: ?>
    <section class="panel"><h1>Halaman tidak ditemukan</h1><a href="?page=home">Kembali ke beranda</a></section>
<?php endif;

renderFooter();
