// import pg from 'pg';
import pg = require('pg');

type TaskByIdParams = {
	param1: string;
	param2: string;
}

type TaskByIdResult = {
	id: string;
	user_id: string;
	title: string;
	completed: boolean;
	due_date: Date | null;
	created_at: Date;
	updated_at: Date;
}

async function taskById(client: pg.Client | pg.Pool | pg.PoolClient, params: TaskByIdParams): Promise<TaskByIdResult | null> {
	const sql = `
	-- name: task_by_id
	select *
	from tasks
	where id = $1 and user_id = $2;
	`
	return client.query({ text: sql, rowMode: 'array', values: [params.param1, params.param2] })
		.then(res => res.rows.length > 0 ? mapArrayToTaskByIdResult(res.rows[0]) : null);
}

function mapArrayToTaskByIdResult(data: any) {
	const result: TaskByIdResult = {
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

module.exports = { taskById };
