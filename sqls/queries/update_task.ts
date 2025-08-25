// import pg from 'pg';
import pg = require('pg');

type UpdateTaskData = {
	param1: string | null;
	param2: string | null;
	param3: string;
	param4: boolean;
}

type UpdateTaskParams = {
	param5: Date;
	param6: boolean;
}

type UpdateTaskResult = {
	id: string;
	user_id: string;
	title: string;
	completed: boolean;
	due_date: Date | null;
	created_at: Date;
	updated_at: Date;
}

async function updateTask(client: pg.Client | pg.Pool | pg.PoolClient, data: UpdateTaskData, params: UpdateTaskParams): Promise<UpdateTaskResult> {
	const sql = `
	-- name: update_task
	update tasks
	set
	  title = coalesce($3, title),
	  completed = coalesce($4, completed),
	  due_date = case when $6 then $5 else due_date end,
	  updated_at = now()
	where id = $1 and user_id = $2
	returning *;
	`
	return client.query({ text: sql, rowMode: 'array', values: [data.param1, data.param2, data.param3, data.param4, params.param5, params.param6] })
		.then(res => mapArrayToUpdateTaskResult(res.rows[0]));
}

function mapArrayToUpdateTaskResult(data: any) {
	const result: UpdateTaskResult = {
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

module.exports = { updateTask };
