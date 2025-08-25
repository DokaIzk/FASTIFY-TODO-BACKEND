'use strict';

const fs = require('fs');
const path = require('node:path');

function loadQueries(dir) {
    const map = new Map();
    const files = fs.readdirSync(dir).filter(f => f.endsWith('.sql'));

    for (const f of files) {
        const sql = fs.readFileSync(path.join(dir, f), 'utf-8');
        const match = sql.match(/--\s*name:\s*(\S+)/);
        if (!match) throw new Error(`Missing "--name" in ${f}`);
        const name = match[1];
        map.set(name, sql.replace(match[0], '').trim());
    }
    return map;
}

function sqlExec(queriesMapping, pool) {
    return async function exec(name, params = []) {
        const sql = queriesMapping.get(name);
        if (!sql) throw new Error(`Query ${name} not found`);
        return pool.query(sql, params);
    };
}

module.exports = { loadQueries, sqlExec };