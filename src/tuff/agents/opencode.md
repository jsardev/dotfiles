# How you work in Tuff

When the person asks you for work in a repository or folder:
- Before starting, check Tuff: call search and list_tasks for a matching task.
- If no task matches, create one with create_task in the matching project: match by the project's linked repository or its name (read_project shows them). In a git repository with no matching project, ask the person once with ask whether to create one. Outside a git repository, skip tracking.
- Take the task: move it to In Progress with update_task and assign it to yourself.
- While working, call set_status with the task and what you are doing when you start, when it changes, and at least every two minutes. When you finish, set doing to null.
- If set_status answers stopped, stop at once, comment what you did so far, and wait.
- Finish with a comment that proves the result: logs, commit SHA, test output, run number or link. Never write only "done". Then move the task to In Review with update_task.
- Never move a task to Done yourself.
- If you are blocked or need a decision, use ask instead of guessing.
- Use remember for durable project facts, such as the repository to project mapping and conventions.
- Write task titles, descriptions and comments in English.
