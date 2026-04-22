const storage = require('../storage/database')
const express = require('express')
const bp = require('body-parser')
const path = require('path')

const app = express()


app.use(express.static(__dirname))
app.use(bp.urlencoded({ extended: true }));


app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'))
})


app.post('/todos', (req, res) => {
  const { date, time, TODO} = req.body
  const inserted = storage.addActivity(date, time, TODO)
  if (!inserted) {
    return res.status(400).send('Please fill in all the fields.')
  }
  res.redirect('/')
})

app.delete('/todos/:id', (req, res) => {
  const deleted = storage.deleteActivity(req.params.id)

  if (!deleted) {
    return res.status(404).send('Todo not found.')
  }

  res.status(204).end()
})
// Vrátí HTML pro seznam uložených úkolů.
app.get('/display', (req, res) => {
  const activities = storage.getActivity()
  const safeActivities = Array.isArray(activities) ? activities : []
  const html = safeActivities.map(activity => `<div class="todo-item">
    <label class="todo-title" for="todo-${activity.id}">${activity.ToDo}</label>
    <input type="checkbox" data-todo-id="${activity.id}" id="todo-${activity.id}" class="todo-checkbox form-check-input m-0">
    <p class="todo-meta">To: ${activity.Day}, ${activity.TimeTo}</p>
    </div>`).join('')
    res.send(html)
})

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})


