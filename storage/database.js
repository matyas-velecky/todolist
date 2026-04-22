const Database = require('better-sqlite3')
const path = require('path')

const db = new Database(path.join(__dirname, '..', 'messages.db'), { verbose: console.log })

db.exec(`
    CREATE TABLE IF NOT EXISTS todos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        ToDo TEXT NOT NULL,
        Day TEXT NOT NULL,
        TimeTo TEXT NOT NULL,
        Done INTEGER NOT NULL DEFAULT 0,
        timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
    )
`)  

function addActivity(day, time, TODO){
    const normalizedDay = typeof day === 'string' ? day.trim() : '';
    const normalizedTime = typeof time === 'string' ? time.trim() : '';
    const normalizedTodo = typeof TODO === 'string' ? TODO.trim() : '';

    if (!normalizedDay || !normalizedTime || !normalizedTodo) {
        console.warn('Insert skipped: empty values are not allowed.');
        return false;
    }

    try{
        db.prepare(`
            INSERT INTO todos (ToDo, Day, TimeTo, Done)
            VALUES (?, ?, ?, ?)
        `).run(normalizedTodo, normalizedDay, normalizedTime, 0);
        
        console.log("Message was saved to database.");
        return true;
    }catch(error){
        console.error("Error in saved to database", error)
        return false;
    }
}

function errorHandler(){
    const result = db.prepare(`
        SELECT COUNT(*) as count 
        FROM todos 
        WHERE Day IS NULL OR Day = ''
           OR TimeTo IS NULL OR TimeTo = ''
           OR ToDo IS NULL OR ToDo = ''
    `).get();
    if(result.count > 0){
        return true;
    }
    else{
        return false;
    }
}

function getActivity() {
    return db.prepare(`
        SELECT *
        FROM todos
        WHERE Day IS NOT NULL AND trim(Day) <> ''
          AND TimeTo IS NOT NULL AND trim(TimeTo) <> ''
          AND ToDo IS NOT NULL AND trim(ToDo) <> ''
        ORDER BY timestamp ASC
    `).all();
}

function deleteActivity(id) {
    const numericId = Number.parseInt(id, 10);

    if (!Number.isInteger(numericId) || numericId <= 0) {
        return false;
    }

    const result = db.prepare(`
        DELETE FROM todos
        WHERE id = ?
    `).run(numericId);

    return result.changes > 0;
}

function addingToForm(TODO, day, time){
    todolist.innerHTML = `<div>
    <label for="${TODO}">"${TODO}"</label>
    <p>To: ${day}, ${time}</p>
    <input type="checkbox" name="${TODO} id="toRight">
    ></div>`
}

module.exports = {
    getActivity,
    addActivity,
    deleteActivity,
    addingToForm,
    errorHandler
}