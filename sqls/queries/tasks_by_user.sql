-- name: tasks_by_user
select *
from tasks
where user_id = $1
order by created_at desc;