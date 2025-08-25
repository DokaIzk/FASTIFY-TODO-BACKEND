'use strict';

const fp = require('fastify-plugin');
const path = require('node:path');
const { loadQueries, sqlExec } = require('../../services/sqlExec');

async function sqlPlugin(fastify) {
    const queriesDir = path.join(__dirname, '../../sqls/queries');
    const queries = loadQueries(queriesDir);
    const exec = sqlExec(queries, fastify.pg);

    fastify.decorate('sql', { exec });
}

module.exports = fp(sqlPlugin);
