const {createClient} = require("redis");

const client = createClient({
    username: 'default',
    password: '9abyA5yGqwb9kkKqdmUI2l7vSCWsw17M',
    socket: {
        host: 'redis-17024.crce217.ap-south-1-1.ec2.cloud.redislabs.com',
        port: 17024
    }
});

module.exports = client;