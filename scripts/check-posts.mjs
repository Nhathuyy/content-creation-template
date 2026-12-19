import { readFile, readdir, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

async function isFile(path) {
    try {
        return (await stat(path)).isFile();
    } catch (error) {
        if (error.code !== 'ENOENT') throw error;
        return false;
    }
}

const postsPath = process.argv[2] ?? fileURLToPath(new URL('../posts/', import.meta.url));
const entries = await readdir(postsPath, { withFileTypes: true });
const postDirectories = entries.filter((entry) => entry.isDirectory());
const issues = [];

for (const { name } of postDirectories) {
    const postDirectory = join(postsPath, name);
    const postPath = join(postDirectory, 'post.md');
    const label = name + '/post.md';
    if (!(await isFile(postPath))) {
        issues.push(label + ' is missing.');
        continue;
    }

    const post = await readFile(postPath, 'utf8');
    const lines = post.split(/\r?\n/).map((line) => line.trimEnd());
    if (!/^\d{4}-\d{2}-\d{2}-[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name) ||
        !lines.includes('- ID bài — ' + name)) {
        issues.push(label + ' has a missing or mismatched post ID.');
    }
    if (/\{\{[^{}\r\n]+\}\}/.test(post)) {
        issues.push(label + ' still contains a placeholder.');
    }

    const heading = lines.indexOf('## Visual và văn bản thay thế');
    if (heading < 0) {
        issues.push(label + ' is missing the visual section.');
        continue;
    }

    const followingHeading = lines.findIndex((line, index) => index > heading && line.startsWith('## '));
    const visualLines = lines.slice(heading + 1, followingHeading < 0 ? undefined : followingHeading);
    let hasVisual = false;
    let textOnly = false;

    for (const line of visualLines) {
        const row = /^\|\s*([^|]+?)\s*\|/.exec(line);
        const cell = (row?.[1] ?? line).trim().replace(/^`|`$/g, '');
        if (/^chỉ chữ\.?$/.test(cell)) {
            textOnly = true;
            continue;
        }
        if (!row || cell === 'Tệp tương đối' || /^[-: ]+$/.test(cell)) continue;

        hasVisual = true;
        const file = /^\[[^\]]+\]\(([^)]+)\)$/.exec(cell)?.[1] ?? cell;
        if (!/^visuals\/[^\\/:*?"<>|\r\n]+$/.test(file) || /\/\.\.?$/.test(file)) {
            issues.push(label + ' has an invalid visual path (' + cell + ').');
            continue;
        }
        if (!(await isFile(join(postDirectory, file)))) {
            issues.push(label + ' references a missing visual (' + file + ').');
        }
    }

    if (hasVisual === textOnly) {
        issues.push(label + ' must list visuals or mark the post as text only.');
    }
}

if (issues.length > 0) {
    for (const issue of issues) console.error(issue);
    process.exitCode = 1;
} else {
    console.log('Checked ' + postDirectories.length + ' post folder(s).');
}
