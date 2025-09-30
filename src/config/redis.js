const { createClient } =require('redis');

const redisClient = createClient({
     username: 'default',
     password: process.env.REDIS_PASS,
    socket: {
        host: 'redis-16196.crce179.ap-south-1-1.ec2.redns.redis-cloud.com',
        port: 16196
    }
});

module.exports =redisClient;