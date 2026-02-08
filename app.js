const express = require('express');
const bodyParser = require('body-parser');
const { LearningPathIntegration } = require('./personalized_learning_path');

const app = express();
app.use(bodyParser.json());

// Mocked API and database objects
const api = {
  getUserData: async (userId) => ({
    age: 45,
    interests: ['fitness', 'nutrition'],
    goals: ['weight loss'],
    pastCourses: ['Strength Training 101']
  })
};

const database = {
  saveUserLearningPath: async (userId, path) => {
    console.log(`Saved learning path for user ${userId}:`, path);
  },
  getUserLearningPath: async (userId) => [
    'Strength Training 101',
    'Yoga for Men'
  ]
};

const learningPathIntegration = new LearningPathIntegration(api, database);

app.post('/signup', async (req, res) => {
  const { userId } = req.body;
  try {
    await learningPathIntegration.handleUserSignup(userId);
    res.status(200).send('User signup processed and learning path created.');
  } catch (error) {
    res.status(500).send(error.message);
  }
});

app.post('/complete-course', async (req, res) => {
  const { userId, courseId } = req.body;
  try {
    await learningPathIntegration.updatePathOnCourseCompletion(userId, courseId);
    res.status(200).send('Course completion recorded and learning path updated.');
  } catch (error) {
    res.status(500).send(error.message);
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});