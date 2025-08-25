'use strict';

const fp = require('fastify-plugin');
const { betterAuth } = require('better-auth');
const FastifyBetterAuth = require('fastify-better-auth');
const { fromNodeHeaders } = require('better-auth/node');

async function authPlugin(fastify) {
    const pool = fastify.pg;
    const auth = betterAuth({
        database: pool, 
        secret: process.env.BETTER_AUTH_SECRET,
        emailAndPassword: {
            enabled: true,
        }
    });

    // fastify.all('/api/auth/*', async (request, reply) => {
    //     return auth.handler(request, reply);
    // });

    fastify.decorate('auth', auth);

    fastify.register(FastifyBetterAuth, { auth });

    fastify.decorate('verifyAuth', async (request, reply) => {
        try {
            const session = await auth.api.getSession({ headers: fromNodeHeaders(request.headers) });
            if (!session?.user) {
                return reply.code(401).send({ error: 'Unauthorized' });
            }
            request.user = session.user;
        } catch (error) {
            console.error("Error verifying auth session:", error);
            return reply.code(401).send({ error: 'Invalid Session' });
        }
    });
}

module.exports = fp(authPlugin);