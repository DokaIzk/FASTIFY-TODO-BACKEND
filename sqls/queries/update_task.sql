-- name: update_task
update tasks
set
  title = coalesce($3, title),
  completed = coalesce($4, completed),
  due_date = case when $6 then $5 else due_date end,
  updated_at = now()
where id = $1 and user_id = $2
returning *;