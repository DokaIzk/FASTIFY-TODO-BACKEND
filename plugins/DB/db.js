'use strict';

const fp = require('fastify-plugin');
const { Pool } = require('pg');

async function dbPlugin(fastify) {
    const pool = new Pool({connectionString: process.env.DATABASE_URL});

    fastify.decorate('pg', pool);
    fastify.addHook('onClose', async (instance) => {
        await pool.end();
    });
}

module.exports = fp(dbPlugin)