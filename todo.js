// Simple To-Do List JavaScript

// Get HTML elements
const form = document.getElementById('taskForm');
const input = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

// When page loads, get tasks from server
document.addEventListener('DOMContentLoaded', function() {
  loadTasks();
});

// Load tasks from PHP file
function loadTasks() {
  fetch('tasks.php')
    .then(response => response.json())
    .then(tasks => {
      tasks.forEach(task => {
        addTaskToPage(task.task, task.id);
      });
    });
}

// When form is submitted
form.addEventListener('submit', function(e) {
  e.preventDefault(); // Stop form from refreshing page
  
  const taskText = input.value.trim();
  if (taskText === "") return; // Don't add empty tasks

  // Send task to PHP file
  fetch('tasks.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: 'task=' + taskText
  })
  .then(response => response.json())
  .then(data => {
    addTaskToPage(taskText, data.id); // Add to webpage with the ID from database
    input.value = ""; // Clear input box
    input.focus(); // Focus back on input
  });
});

// Add task to the webpage
function addTaskToPage(taskText, taskId) {
  // Create new list item
  const li = document.createElement('li');
  li.className = 'list-group-item d-flex justify-content-between align-items-center';
  li.setAttribute('data-task-id', taskId); // Store the task ID
  
  // Add task content
  li.innerHTML = `
    <span>${taskText}</span>
    <button class="btn btn-outline-danger btn-sm delete-btn">Delete</button>
  `;
  
  // Add to task list
  taskList.appendChild(li);

  // Add delete button functionality
  const deleteBtn = li.querySelector('.delete-btn');
  deleteBtn.addEventListener('click', function() {
    // Delete from database first
    fetch('tasks.php', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: 'id=' + taskId
    })
    .then(() => {
      li.remove(); // Remove from webpage only after successful database deletion
    })
    .catch(error => {
      console.error('Error deleting task:', error);
    });
  });
}

// Focus on input when page loads
window.addEventListener('load', function() {
  input.focus();
});