'use strict'

const { TasksSchema, params, CreateTask, UpdateTask } = require('../../schema/schema');
const services = require('../../services/tasks-queries');
// const fp = require('fastify-plugin');

async function routesPlugin(fastify) {
  fastify.addHook('preHandler', fastify.verifyAuth);

  fastify.post('/', {
    schema: { body: CreateTask, response: { 201: TasksSchema } },
    handler: async (request, reply) => {
      const task = await services.create(fastify, request.user.id, request.body);
      reply.code(201);
      return task; 
    }
  });

  fastify.get('/', {
    schema: { response: { 200: { type: 'array', items: TasksSchema } } },
    handler: async (request, reply) => {
      const tasks = await services.list(fastify, request.user.id);
      reply.code(200);
      return tasks;
    }
  });

  fastify.get('/:id', {
    schema: { params, response: { 200: TasksSchema } },
    handler: async (request, reply) => {
      const task = await services.get(fastify, request.params.id, request.user.id);
      if (!task) return reply.code(404).send({ error: 'Not found' });
      reply.code(200);
      return task;
    }
  });

  fastify.patch('/:id', {
    schema: { params, body: UpdateTask, response: { 200: TasksSchema } },
    handler: async (request, reply) => {
      const task = await services.update(fastify, request.params.id, request.user.id, request.body);
      if (!task) return reply.code(404).send({ error: 'Not found' });
      reply.code(200);
      return task;
    }
  });

  fastify.delete('/:id', {
    schema: { params, response: { 204: {} } },
    handler: async (request, reply) => {
      const task = await services.remove(fastify, request.params.id, request.user.id);
      if (!task) return reply.code(404).send({ error: 'Not found' });
      reply.code(204);
    }
  });
}

module.exports = routesPlugin;