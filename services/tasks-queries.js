'use strict';

const { createTask } = require('../sqls/queries/create_task');
const { taskById } = require('../sqls/queries/task_by_id');
const { tasksByUser } = require('../sqls/queries/tasks_by_user');
const { updateTask } = require('../sqls/queries/update_task');
const { deleteTask } = require('../sqls/queries/delete_task');

async function create (fastify, userId, { title, due_date }) {
    // const { rows } = await fastify.sql.exec('create_task', [userId, title, due_date]);
    // return rows[0];
    const params = { param1: userId, param2: title, param3: due_date ? new Date(due_date) : null };
    return createTask(fastify.pg, params);
}

async function get(fastify, id, userId) {
    // const { rows } = await fastify.sql.exec('task_by_id', [id, userId]);
    // return rows[0];
    return taskById(fastify.pg, { param1: id, param2: userId });
}

async function list (fastify, userId) {
    // const { rows } = await fastify.sql.exec('tasks_by_user', [userId]);
    // return rows;
    return tasksByUser(fastify.pg, { param1: userId });
}

async function update(fastify, id, userId, payload) {
    const { title, completed, due_date } = payload;
    const due_date_present = Object.hasOwn(payload, 'due_date');
    const data = { param1: id, param2: userId, param3: title ?? null, param4: completed };
    const params = {param5: due_date ? new Date(due_date) : null, param6: due_date_present};

    return updateTask(fastify.pg, data, params);
    // const params = [id, userId, title ?? null, completed ?? null, due_date ?? null, due_date_present];
    // const { rows } = await fastify.sql.exec('update_task', params);
    // return rows[0] || null;


}

async function remove(fastify, id, userId) {
    // const { rows } = await fastify.sql.exec('delete_task', [id, userId]);
    // return rows[0] || null;
    return deleteTask(fastify.pg, { param1: id, param2: userId });
}

module.exports = { create, get, list, update, remove };