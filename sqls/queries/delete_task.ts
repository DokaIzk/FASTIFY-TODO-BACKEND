// import pg from 'pg';
import pg = require('pg');

type DeleteTaskParams = {
	param1: string;
	param2: string;
}

type DeleteTaskResult = {
	id: string;
	user_id: string;
	title: string;
	completed: boolean;
	due_date: Date | null;
	created_at: Date;
	updated_at: Date;
}

async function deleteTask(client: pg.Client | pg.Pool | pg.PoolClient, params: DeleteTaskParams): Promise<DeleteTaskResult> {
	const sql = `
	-- name: delete_task
	delete from tasks
	where id = $1 and user_id = $2
	returning *;
	`
	return client.query({ text: sql, rowMode: 'array', values: [params.param1, params.param2] })
		.then(res => mapArrayToDeleteTaskResult(res.rows[0]));
}

function mapArrayToDeleteTaskResult(data: any) {
	const result: DeleteTaskResult = {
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

module.exports = { deleteTask };
