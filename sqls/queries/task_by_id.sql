-- name: task_by_id
select *
from tasks
where id = $1 and user_id = $2;