const async = require('async');

function TaskList(taskDao) {
  this.taskDao = taskDao;
}

TaskList.prototype = {
  showTasks: async function(req, res) {
    const querySpec = {
      query: 'SELECT * FROM root r WHERE r.completed=@completed',
      parameters: [{
        name: '@completed',
        value: false
      }]
    };

    try {
      const items = await this.taskDao.find(querySpec);
      res.render('index', {
        title: 'My ToDo List ',
        tasks: items
      });
    } catch (err) {
      console.error('Error showing tasks:', err);
      throw err;
    }
  },

  addTask: async function(req, res) {
    const item = req.body;

    try {
      await this.taskDao.addItem(item);
      res.redirect('/');
    } catch (err) {
      console.error('Error adding task:', err);
      throw err;
    }
  },

  completeTask: async function(req, res) {
    const completedTasks = Object.keys(req.body);

    try {
      // Process tasks sequentially to avoid race conditions
      for (const completedTask of completedTasks) {
        await this.taskDao.updateItem(completedTask);
      }
      res.redirect('/');
    } catch (err) {
      console.error('Error completing task:', err);
      throw err;
    }
  }
};

module.exports = TaskList;
