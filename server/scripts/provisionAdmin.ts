import crypto from 'node:crypto';
import readline from 'node:readline';
import bcrypt from 'bcryptjs';
import { config } from '../config.js';
import { closeDatabase, execute, initDatabase, queryOne } from '../db/database.js';
import { seedDatabase } from '../db/seed.js';

function askHidden(promptText: string): Promise<string> {
  return new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    const stdin = process.stdin;
    const onData = (char: Buffer) => {
      const str = char.toString('utf8');
      if (str === '\r' || str === '\n' || str === '\u0004') {
        stdin.removeListener('data', onData);
      } else {
        process.stdout.clearLine(0);
        process.stdout.cursorTo(0);
        process.stdout.write(promptText + '*'.repeat(rl.line.length));
      }
    };
    if (stdin.isTTY) {
      stdin.on('data', onData);
    }
    rl.question(promptText, (answer) => {
      if (stdin.isTTY) {
        stdin.removeListener('data', onData);
        process.stdout.write('\n');
      }
      rl.close();
      resolve(answer);
    });
  });
}

async function main() {
  await initDatabase();
  await seedDatabase();

  let password = config.adminInitialPassword;
  if (!password || password.startsWith('CHANGE_ME') || password.length < 10) {
    password = await askHidden(
      `Enter password for administrator '${config.adminUsername}' (${config.adminEmail}) [min 10 chars]: `,
    );
  }

  if (!password || password.length < 10) {
    console.error('Error: Password must be at least 10 characters long.');
    process.exitCode = 1;
    closeDatabase();
    return;
  }

  const now = new Date().toISOString();
  const passwordHash = await bcrypt.hash(password, 12);
  const existing = queryOne<{ id: string }>(
    'SELECT id FROM admins WHERE LOWER(username) = ? OR LOWER(email) = ?',
    [config.adminUsername, config.adminEmail],
  );

  if (existing) {
    execute(
      `UPDATE admins SET username = ?, email = ?, password_hash = ?, is_active = 1, updated_at = ? WHERE id = ?`,
      [config.adminUsername, config.adminEmail, passwordHash, now, existing.id],
    );
    execute('DELETE FROM login_attempts WHERE LOWER(identifier) IN (?, ?)', [
      config.adminUsername,
      config.adminEmail,
    ]);
    console.info(`Updated administrator '${config.adminUsername}' (${config.adminEmail}) credentials successfully.`);
  } else {
    execute(
      `INSERT INTO admins (id, username, email, display_name, role, password_hash, is_active, created_at, updated_at)
       VALUES (?, ?, ?, ?, 'admin', ?, 1, ?, ?)`,
      [
        crypto.randomUUID(),
        config.adminUsername,
        config.adminEmail,
        'UniverseFacts Control',
        passwordHash,
        now,
        now,
      ],
    );
    console.info(`Provisioned administrator '${config.adminUsername}' (${config.adminEmail}) successfully.`);
  }

  closeDatabase();
}

main().catch((err) => {
  console.error('Failed to provision administrator:', err);
  closeDatabase();
  process.exit(1);
});
