// Runs the backend against a local Vidus API (APP_ENV=local, http://localhost:5000).
// Works the same in Git Bash, PowerShell and cmd. Use `node .` for the hosted API.
process.env.APP_ENV = 'local'
require('../index.js')
