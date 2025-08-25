// import pg from 'pg';
import pg = require('pg');

type TasksByUserParams = {
	param1: string;
}

type TasksByUserResult = {
	id: string;
	user_id: string;
	title: string;
	completed: boolean;
	due_date: Date | null;
	created_at: Date;
	updated_at: Date;
}

async function tasksByUser(client: pg.Client | pg.Pool | pg.PoolClient, params: TasksByUserParams): Promise<TasksByUserResult[]> {
	const sql = `
	-- Named SQL queries for use via fastify.sql.exec(name, params)
	
	-- name: tasks_by_user
	select *
	from tasks
	where user_id = $1
	order by created_at desc;
	`
	return client.query({ text: sql, rowMode: 'array', values: [params.param1] })
		.then(res => res.rows.map(row => mapArrayToTasksByUserResult(row)));
}

function mapArrayToTasksByUserResult(data: any) {
	const result: TasksByUserResult = {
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

module.exports = { tasksByUser };
