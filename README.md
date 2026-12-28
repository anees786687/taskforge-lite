# TaskForge Lite

TaskForge Lite is a small project for learning Node.js and Bash. The goal is to log tasks from the terminal and review what you finished at the end of the day.

**What works today:** You can start the server, open a simple home page and check that the server is running. Task management and the Bash script are still in development.

## What you need

- **Node.js** runs the server. This project was tested with Node.js 24.
- **npm** runs the start command defined in [package.json](package.json).
- **curl** sends requests to the server from your terminal.

Check that each tool is installed by running these commands. Each one should print a version number.

```bash
node --version
npm --version
curl --version
```

The server uses built-in Node.js modules, so you can skip `npm install`.

## Getting started

### 1. Start the server

Open a terminal in the project folder. This is the folder that contains `package.json`.

```bash
npm start
```

This runs [src/server.js](src/server.js). Leave this terminal open while you use the server.

### 2. Open the home page

Visit [http://localhost:3000](http://localhost:3000) in your browser. You should see the heading **TaskForge**.

The server uses port `3000` by default. If you set the `PORT` environment variable, use that port in the examples below.

### 3. Check the server

Open a second terminal and run this command.

```bash
curl -i http://localhost:3000/health
```

The `-i` flag shows the response headers along with the body. Look for `200 OK` on the first line. The response body should look like this.

```json
{"status":"ok"}
```

### 4. Stop the server

Go back to the first terminal and press **Ctrl+C**.

## Available endpoints

An endpoint is a way to ask the server to do something. For example, `GET /health` asks the server to report its status.

| Method | Path | What the server sends back |
| --- | --- | --- |
| GET | `/` or `/index.html` | The home page |
| GET | `/health` | A JSON message confirming the server is running |

You can also try these requests while the server is running.

| Command | Expected result | Why |
| --- | --- | --- |
| `curl -i http://localhost:3000/unknown` | `404 Not Found` | The path does not exist. |
| `curl -i -X POST http://localhost:3000/health` | `405 Method Not Allowed` | The path exists, but it only accepts GET. |

## Planned features

### Task API

The Node.js server will manage the tasks. Each task will have a unique ID. In the paths below, replace `:id` with the ID of a specific task.

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/tasks` | List all tasks |
| GET | `/tasks/:id` | View one task |
| POST | `/tasks` | Add a task |
| PATCH | `/tasks/:id` | Edit, complete or reopen a task |
| DELETE | `/tasks/:id` | Delete a task |

The first version will keep tasks in a JavaScript array in memory. Stopping the server will erase those tasks. Saving tasks between sessions is a later goal.

### Bash commands

The Bash script will use `curl` to send requests to the same server. For example, you could add a task in the morning and review your progress in the evening.

These commands show the planned workflow. They do not work yet.

```bash
taskforge add "Finish the HTTP lesson"
taskforge list
taskforge review
```

Once tasks can be saved between sessions, the next goal is to schedule a daily review so you do not have to run it by hand.
