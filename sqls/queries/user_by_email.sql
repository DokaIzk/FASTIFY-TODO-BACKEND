-- name: user_by_email
select * from "user" where email = $1;