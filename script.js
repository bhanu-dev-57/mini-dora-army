// Mini-Dora Army: mission board interactions
const completeTask = document.getElementById('completeTask');
const missionThree = document.getElementById('missionThree');
const taskStatus = document.getElementById('taskStatus');
const progressBar = document.getElementById('progressBar');
const progressText = document.getElementById('progressText');
const progressNumber = document.getElementById('progressNumber');
const progressMessage = document.getElementById('progressMessage');
const activeCount = document.getElementById('activeCount');
const demoNote = document.getElementById('demoNote');
const testFeedback = document.getElementById('testFeedback');
const toast = document.getElementById('toast');

let missionComplete = false;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove('show'), 2200);
}
function updateProgress() {
  const percent = missionComplete ? 100 : 67;
  progressBar.style.width = `${percent}%`;
  progressText.textContent = `${percent}%`;
  progressNumber.textContent = `${percent}%`;
  activeCount.textContent = missionComplete ? '00' : '01';
  progressMessage.textContent = missionComplete
    ? 'Amazing work! All missions are complete.'
    : "You're nearly there. Complete the final mission!";
}
completeTask.addEventListener('click', () => {
  missionComplete = !missionComplete;
  completeTask.textContent = missionComplete ? '✓' : '○';
  completeTask.style.background = missionComplete ? '#e9f8f0' : '#f3f1ff';
  completeTask.style.color = missionComplete ? '#2ba777' : '#6d5ce7';
  missionThree.classList.toggle('completed', missionComplete);
  taskStatus.textContent = missionComplete ? 'Completed' : 'In progress';
  taskStatus.className = `pill ${missionComplete ? 'done' : 'pending'}`;
  updateProgress();
  showToast(missionComplete ? 'Final mission completed!' : 'Mission moved back to progress.');
});

// Bug fix demonstration: clear the input value and reset its visual feedback.
document.getElementById('clearNote').addEventListener('click', () => {
  demoNote.value = '';
  testFeedback.textContent = 'Mission note cleared successfully.';
  showToast('Mission note cleared.');
});

// Reset gadget: restores every interactive mission field to its initial state.
document.getElementById('resetBtn').addEventListener('click', () => {
  missionComplete = false;
  completeTask.textContent = '○';
  completeTask.style.background = '#f3f1ff';
  completeTask.style.color = '#6d5ce7';
  missionThree.classList.remove('completed');
  taskStatus.textContent = 'In progress';
  taskStatus.className = 'pill pending';
  demoNote.value = '';
  testFeedback.textContent = 'Board and mission note have been reset.';
  updateProgress();
  showToast('Mission board reset successfully.');
});

document.getElementById('year').textContent = new Date().getFullYear();
updateProgress();
