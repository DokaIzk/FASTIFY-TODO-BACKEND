-- name: delete_task
delete from tasks
where id = $1 and user_id = $2
returning *;