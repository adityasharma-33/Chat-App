const { createClient } = require('redis');
const redisClient = createClient({
        username: 'default',
    password: process.env.REDIS_PSWD,
    socket: {
        host: 'redis-13497.c212.ap-south-1-1.ec2.cloud.redislabs.com',
        port: 13497
    }
});
module.exports = redisClient;