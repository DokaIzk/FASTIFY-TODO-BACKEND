// import pg from 'pg';
import pg = require('pg');

type CreateTaskParams = {
	param1: string;
	param2: string;
	param3: Date | null;
}

type CreateTaskResult = {
	id: string;
	user_id: string;
	title: string;
	completed: boolean;
	due_date: Date | null;
	created_at: Date;
	updated_at: Date;
}

async function createTask(client: pg.Client | pg.Pool | pg.PoolClient, params: CreateTaskParams): Promise<CreateTaskResult> {
	const sql = `
	-- name: create_task
	insert into tasks (user_id, title, completed, due_date, created_at, updated_at)
	values ($1, $2, false, $3, now(), now())
	returning *;
	`
	return client.query({ text: sql, rowMode: 'array', values: [params.param1, params.param2, params.param3] })
		.then(res => mapArrayToCreateTaskResult(res.rows[0]));
}

function mapArrayToCreateTaskResult(data: any) {
	const result: CreateTaskResult = {
		id: data[0],
		user_id: data[1],
		title: data[2],
		completed: data[3] != null ? Boolean(data[3]) : data[3],
		due_date: data[4] != null ? new Date(data[4]) : data[4],
		created_at: new Date(data[5]),
		updated_at: new Date(data[6])
	}
	return result;
}

module.exports = { createTask };
