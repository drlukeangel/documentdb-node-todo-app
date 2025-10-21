var config = {}

config.endpoint = process.env.COSMOS_ENDPOINT || process.env.HOST || "[URI for Cosmos DB endpoint]";
config.key = process.env.COSMOS_KEY || process.env.AUTH_KEY || "[Master key for Cosmos DB]";
config.databaseId = "ToDoList";
config.containerId = "Items";

module.exports = config;
