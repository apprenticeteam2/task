function getToday() {
	const date = new Date()

	const yyyy = date.getFullYear()
	const mm = ('0' + (date.getMonth() + 1)).slice(-2)
	const dd = ('0' + date.getDate()).slice(-2)

	return yyyy + '-' + mm + '-' + dd
}

const datePicker = document.getElementById('date-picker')
datePicker.value = getToday()
datePicker.addEventListener('change', function () {
	const selectedDate = this.value
	console.log(selectedDate)
	const url = `/api/tasks/history?date=${selectedDate}`

	// Fetchリクエストを送信
	fetch(url)
		.then((response) => {
			if (!response.ok) {
				throw new Error('サーバーエラー')
			}
			return response.json()
		})
		.then((data) => {
			tasks = data.tasks
			const tasksContainer = document.querySelector('.tasks')
			tasksContainer.innerHTML = ''
			if (tasks && tasks.length > 0) {
				tasks.forEach((task) => {
					const taskElement = document.createElement('div')
					taskElement.className = `task ${task.completed ? 'task-success' : 'task-fail'}`
					taskElement.innerHTML = `
						<div class="time-range">
							<p>
								<time class="start-time" datetime="${task.start_time}">${task.start_time}</time>
								-
								<time class="end-time" datetime="${task.end_time}">${task.end_time}</time>
							</p>
						</div>
						<div class="task-footer">
							<div class="task-name">${task.name}</div>
							<div class="task-status" role="status"></div>
						</div>
					`
					tasksContainer.appendChild(taskElement)
				})
			} else {
				tasksContainer.innerHTML = '<img src="images/girl.png">'
			}
		})
		.catch((error) => {
			console.error('error:', error)
		})
})
