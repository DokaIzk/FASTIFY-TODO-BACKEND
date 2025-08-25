// import pg from 'pg';
import pg = require('pg');

type UserByEmailParams = {
	param1: string;
}

type UserByEmailResult = {
	id: string;
	name: string;
	email: string;
	emailVerified: boolean;
	image: string | null;
	createdAt: Date;
	updatedAt: Date;
}

async function userByEmail(client: pg.Client | pg.Pool | pg.PoolClient, params: UserByEmailParams): Promise<UserByEmailResult[]> {
	const sql = `
	-- name: user_by_email
	select * from "user" where email = $1;
	`
	return client.query({ text: sql, rowMode: 'array', values: [params.param1] })
		.then(res => res.rows.map(row => mapArrayToUserByEmailResult(row)));
}

function mapArrayToUserByEmailResult(data: any) {
	const result: UserByEmailResult = {
		id: data[0],
		name: data[1],
		email: data[2],
		emailVerified: data[3] != null ? Boolean(data[3]) : data[3],
		image: data[4],
		createdAt: new Date(data[5]),
		updatedAt: new Date(data[6])
	}
	return result;
}

module.exports = { userByEmail };
