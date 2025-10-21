const cosmosUtils = require('./docdbUtils');

function TaskDao(cosmosClient, databaseId, containerId) {
  this.client = cosmosClient;
  this.databaseId = databaseId;
  this.containerId = containerId;

  this.database = null;
  this.container = null;
}

TaskDao.prototype = {
  init: async function() {
    this.database = await cosmosUtils.getOrCreateDatabase(this.client, this.databaseId);
    this.container = await cosmosUtils.getOrCreateContainer(this.database, this.containerId);
  },

  find: async function(querySpec) {
    if (!this.container) {
      throw new Error("Container is not initialized. Please call init() first.");
    }

    const { resources } = await this.container.items.query(querySpec).fetchAll();
    return resources;
  },

  addItem: async function(item) {
    if (!this.container) {
      throw new Error("Container is not initialized. Please call init() first.");
    }

    item.date = Date.now();
    item.completed = false;

    const { resource } = await this.container.items.create(item);
    return resource;
  },

  updateItem: async function(itemId) {
    if (!this.container) {
      throw new Error("Container is not initialized. Please call init() first.");
    }

    const doc = await this.getItem(itemId);
    doc.completed = true;

    const { resource } = await this.container.item(itemId, itemId).replace(doc);
    return resource;
  },

  getItem: async function(itemId) {
    if (!this.container) {
      throw new Error("Container is not initialized. Please call init() first.");
    }

    const querySpec = {
      query: 'SELECT * FROM root r WHERE r.id=@id',
      parameters: [{
        name: '@id',
        value: itemId
      }]
    };

    const { resources } = await this.container.items.query(querySpec).fetchAll();
    return resources[0];
  }
};

module.exports = TaskDao;
