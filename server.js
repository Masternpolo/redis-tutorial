const redis = require('redis');
const client = redis.createClient({
    host: 'localhost',
    port: 6379
})

client.on('error', (err) => {
    console.log("redis client error: ", err);
});

const testRedisConnection = async () => {
    try {
        await client.connect();
        console.log("Connected to Redis");
        // saving a value
        await client.set('name', 'Ogomegbunam');
        // retriving a value
        const value = await client.get('name');
        console.log("The name saved in redis is : ", value);
        // deleteing a value
        const deleteName = await client.del('name');
        console.log(deleteName);
        // checking if deleting value was successful
        const checkName = await client.get('name');
        console.log(checkName);

        // setting a value for increment
        await client.set('counter', 10);
        // incrementing counter
        const setCounter = await client.incr('counter')
        console.log(setCounter);
        // decrement counter
        const decrementCounter = await client.decr('counter')
        console.log(decrementCounter);
        
        
    } catch (err) {
        console.error("redis client error: ", err);
    } finally {
        await client.quit();
    }
}
testRedisConnection()