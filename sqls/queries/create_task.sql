-- name: create_task
insert into tasks (user_id, title, completed, due_date, created_at, updated_at)
values ($1, $2, false, $3, now(), now())
returning *;