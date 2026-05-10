<div class="table-wrap">
    <table data-alumni-table>
        <thead>
            <tr>
                <th>NIM</th>
                <th>Nama</th>
                <th>Prodi</th>
                <th>Tahun</th>
                <th>Email</th>
                <th>Aksi</th>
            </tr>
        </thead>
        <tbody>
            <?php foreach ($alumniList as $item): ?>
                <tr>
                    <td><?= e($item['nim']) ?></td>
                    <td><?= e($item['name']) ?></td>
                    <td><?= e($item['major']) ?></td>
                    <td><?= e((string) $item['graduation_year']) ?></td>
                    <td><?= e($item['email']) ?></td>
                    <td>
                        <form method="post" data-confirm="Hapus data alumni <?= e($item['nim']) ?>?">
                            <input type="hidden" name="action" value="delete_alumni">
                            <input type="hidden" name="nim" value="<?= e($item['nim']) ?>">
                            <button class="button danger button-small" type="submit">Hapus</button>
                        </form>
                    </td>
                </tr>
            <?php endforeach; ?>
            <?php if (!$alumniList): ?>
                <tr><td colspan="6" class="empty">Belum ada data alumni.</td></tr>
            <?php endif; ?>
        </tbody>
    </table>
</div>
