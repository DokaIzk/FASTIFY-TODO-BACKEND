const TasksSchema = {
    type: 'object',
    additionalProperties: false,
    properties: {
        id: {type: 'string'},
        user_id: {type: 'string'},
        title: {type: 'string'},
        completed: {type: 'boolean'},
        due_date: {
            anyOf: [
                { type: 'string', format: 'date-time' },
                { type: 'string', format: 'date' },
                { type: 'null' }
              ]
        },
        created_at: {type: 'string', format: 'date-time'},
        updated_at: {type: 'string', format: 'date-time'}
    },
    required: ['id', 'user_id', 'title', 'completed', 'due_date', 'created_at', 'updated_at']
};

const params = {
    type: 'object',
    additionalProperties: false,
    properties: {
        id: {type: 'string'},
    },
    required: ['id']
};

const CreateTask = {
    type: 'object',
    additionalProperties: false,
    properties: {
      title: { type: 'string', minLength: 1 },
      due_date: { type: 'string', format: 'date' }
    },
    required: ['title']
};

const UpdateTask = {
    type: 'object',
    additionalProperties: false,
    properties: {
      title: { type: 'string', minLength: 1 },
      due_date: { type: 'string', format: 'date-time' },
      completed: { type: 'boolean' }
    }
};


module.exports = { TasksSchema, params, CreateTask, UpdateTask }