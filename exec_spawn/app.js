const {exec, spawn} = require('child_process');

const childProcess = exec('dir', (err, stdout, stderr) => {
    if (err) {
        console.log(err.message);
    }

    console.log(`stdout: ${stdout}`);
    console.log(`stderr: ${stderr}`);
})

childProcess.on('exit', (code) => {
    console.log(`Exit code: ${code}`);
})

const childProcessSpawn = spawn('ipconfig');

childProcessSpawn.stdout.on('data', (data) => {
    console.log(`STDOUT: ${data}`);
})

childProcessSpawn.stderr.on('data', (data) => {
    console.log(`STDERR: ${data}`);
})

childProcessSpawn.on('exit', (code) => {
    console.log(`Exit code: ${code}`);
})