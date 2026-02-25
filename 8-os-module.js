const { log } = require('console');
const os = require('os');

//info about aurrent user
const user = os.userInfo();
console.log(user)

//method return the system uptime in seconds

console.log(`The system uptime is ${os.uptime()}`);

const currentOS = {
    name: os.type(),
    release: os.release(),
    Total: os.totalmem(),
    Free: os.freemem()
}

console.log(currentOS);
