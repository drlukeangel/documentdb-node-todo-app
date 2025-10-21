var CosmosUtils = {
  getOrCreateDatabase: async function(client, databaseId) {
    const { database } = await client.databases.createIfNotExists({ id: databaseId });
    return database;
  },

  getOrCreateContainer: async function(database, containerId) {
    const { container } = await database.containers.createIfNotExists({ id: containerId });
    return container;
  }
};

module.exports = CosmosUtils;
