const redis = require('redis');
const client = redis.createClient({
    host: 'localhost',
    port: 6379
})

client.on('error', (err) => {
    console.log("redis client error: ", err);
});

const redisDataStructure = async () => {
    try {
        //Strings
        await client.connect();
        console.log('connected to redis db');
        //setting / saving a value
        await client.set('myName', 'Ezemmuo');
        // retriving a value
        const myName = await client.get('myName');
        console.log(myName);

        // setting multiple values
        await  client.mSet(['username', 'Ezemmuo', 'stack', 'Node.js', 'language', 'JavaScript'])
        // getting multiple string values
        const [username, stack, language] = await client.mGet(['username', 'stack', 'language'])
        console.log(username, '\n', stack, '\n', language);
        await client.del('fruits');

        // // Lists -> LPUSH, RPUSH, LRANGE, LPOP, RPOP
        // // pushing multiple elements to a list
        await client.lPush('fruits', ['banana', 'apple', 'orange']);
        // // Pushing an element at the begining of a list
        await client.lPush('fruits', 'mango')
        // extracting all elements in a list
        const fruits = await client.lRange('fruits', 0, -1);
        console.log(fruits);

        // // Pushing element(s) at the end of a list
        await client.rPush('fruits', 'guava')
        const fruitsFromRight = await client.lRange('fruits', 0, -1);
        console.log(fruitsFromRight);

        // // Removing an element at the begining of a list
        const leftPoppedFruit = await client.lPop('fruits');
        const remainingFruits = await client.lRange('fruits', 0, -1);
        console.log(leftPoppedFruit);
        console.log(remainingFruits);

        // // Removing an element at the end of a list
        const rightPoppedFruit = await client.rPop('fruits');
        const fruitsRemaining = await client.lRange('fruits', 0, -1);
        console.log(rightPoppedFruit);
        console.log(fruitsRemaining);

        // Sets -> SADD, SMEMBERS, SISMEMBER, SREM
        await client.del('students');
        // adding / saving set to redis
        await client.sAdd('students', ['john', 'james', 'joe']);

        // getting all members of a set
        const students = await client.sMembers('students');
        console.log(students);

        // add a member to a set
        await client.sAdd('students', 'nne');
        const updatedStudents = await client.sMembers('students');
        console.log(updatedStudents);

        // check if a member exist in a set
        const isJoeExist = await client.sIsMember("students", "oge");
        console.log(isJoeExist);

        // Remove a member from a set
        const removedStudent = await client.sRem('students', 'john');
        const newUpdatedStudents = await client.sMembers('students');
        console.log(removedStudent);
        console.log(newUpdatedStudents);

        // Sorted Sets -> ZADD, ZRANGE, ZRANK
        // adding / saving set to redis
        await client.zAdd('studentsData', [{
            score : 50, value : "joe"
        },
        {
             score : 150, value : "james"
        },
        {
            score : 80, value : "john"
        }
        ]);
        // getting all members of a set
        const highestToLowest = await client.zRange('studentsData', 0, -1)
        console.log(highestToLowest);

        // getting all members elenments with their scores 
        const extractAll = await client.zRangeWithScores('studentsData', 0, -1)
        console.log(extractAll);
        
        // get the rank of a member in a sorted set
        const rankOfJames = await client.zRank('studentsData', 'james')
        console.log(rankOfJames);

        // Hashes -> HSET, HGET, HGETALL, HDEL
        await client.hSet("user:1", {
            name: 'Ezemmuo',
            stack: 'Node.js',
            id: 1
        });

        // getting a particular field from a hash
        const userName = await client.hGet('user:1', 'name');
        console.log(userName);

        // getting all fields and values from a hash
        // const userDetails = await client.hGetAll('user:1');
        // console.log(userDetails);

        // deleting a field from a hash
        await client.hDel('user:1', 'stack');
        const userDetails = await client.hGetAll('user:1');
        console.log(userDetails);

    } catch (err) {
        console.error(err);
    } finally {
        await client.quit()
    }
}
redisDataStructure();