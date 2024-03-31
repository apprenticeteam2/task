export function judgeTime() {
	document.addEventListener('DOMContentLoaded', function () {
		console.log('ページを読み込みました')
		// タスク完了ボタンの情報を取得
		const tasks = tasksData
		tasks.forEach((task) => {
			// erb側でswitch idの付与しました
			// const addIdToSwitch = document.getElementsByClassName("switch");
			// const switchId = `switch${task.id}`;
			// addIdToSwitch[0].setAttribute("id", switchId);
			const completeTaskButton = document.getElementById(`switch${task.id}`)
			completeTaskButton.disabled = false

			// タスク完了ボタンのクリックイベント
			completeTaskButton.addEventListener('change', function (event) {
				// Dateクラスからインスタンスを作成
				console.log('aa')
				completeTaskButton.disabled = true
				const currentTime = new Date()
				// 時間や、分を取得
				const hours = currentTime.getHours()
				const minutes = currentTime.getMinutes()
				// 開始時間と終了時間を、HTMLから取得
				// const startDateTime = document.querySelector(task.start-time).textContent;
				// const endDateTime = document.querySelector(task.end-time).textContent;
				const startTime = task.start_time
				const endTime = task.end_time

				// 初期値を投入
				// const startDateTime = '2024-11-08 13:40'
				// const endDateTime = '2024-11-08 14:40'
				// console.log(startDateTime)
				// const [startDate, startTime] = startDateTime.split(" ");
				// console.log(startTime)
				const [startHours, startMinutes] = startTime.split(':').map(Number)
				// const [endDate, endTime] = endDateTime.split(" ");
				const [endHours, endMinutes] = endTime.split(':').map(Number)
				const startTotalMinutes = startHours * 60 + startMinutes
				const endTotalMinutes = endHours * 60 + endMinutes
				const currentTotalMinutes = hours * 60 + minutes
				// NaN NaN 889
				console.log(startTotalMinutes, endTotalMinutes, currentTotalMinutes)

				// //JSONオブジェクトから任意のプロパティを取り出す
				// // start_timeは、'2024-11-08 13:40'
				// const startDateTime = mydata['start_time'];
				// const endDateTime = mydata['end_time'];

				/*6:50-7:10(6:55にクリア) 時間が違う場合に対応するため、時間を分数に直して比較。
				 */
				let is_task_success
				if (startTotalMinutes <= currentTotalMinutes && currentTotalMinutes <= endTotalMinutes) {
					// 成功メッセージ
					console.log('成功')
					is_task_success = true
					showModal('タスクを成功しました！')
				} else {
					// 失敗メッセージ
					console.log('失敗')
					is_task_success = false
					showModal('タスクを失敗しました...')
				}
				fetch(`/api/task/${task.id}/complete`, {
					method: 'PATCH',
					headers: {
						'Content-Type': 'application/json',
					},
					body: JSON.stringify({
						task_id: task.id,
						completed: is_task_success,
					}),
				})
					.then((response) => {
						if (!response.ok) {
							throw new Error('サーバーエラー')
						}
						return response.json()
					})
					.then((data) => {
						const taskElement = document.getElementById(`task${task.id}`)
						const switchWrapper = taskElement.querySelector('.switch-wrapper')

						if (data.completed == 1) {
							taskElement.classList.add('task-success')
						} else if (data.completed == 0) {
							taskElement.classList.add('task-fail')
						}
						switchWrapper.classList.add('hide-switch')
					})
					.catch((error) => console.log('error', error))
			})
		})

		// モーダル関連の情報を取得
		const modal = document.getElementById('modal')
		const modalTextFailure = document.getElementById('modalTextFailure')
		const modalTextSuccess = document.getElementById('modalTextSuccess')
		const imageFailure = document.createElement('img')
		imageFailure.src = '../images/failure.png'
		imageFailure.alt = '失敗画像'
		imageFailure.className = 'failure_image'

		const imageSuccess = document.createElement('img')
		imageSuccess.src = '../images/success.png'
		imageSuccess.alt = '成功画像'
		imageSuccess.className = 'success_image'

		// モーダルの閉じるボタンの情報を取得
		const closeButton = document.querySelector('.closeButton')
		// モーダルを表示する関数
		function showModal(message) {
			if (message == 'タスクを失敗しました...' ) {
				modalTextFailure.textContent = message
				modalTextSuccess.textContent = ''
				modalTextFailure.after(imageFailure)
				imageSuccess.remove();

				modal.style.display = 'block'
			} else {
				modalTextSuccess.textContent = message
				modalTextFailure.textContent = ''
				imageFailure.remove();
				modalTextSuccess.after(imageSuccess)
				modal.style.display = 'block'
			}
		}

		// 閉じるボタンのイベント
		closeButton.addEventListener('click', function () {
			// モーダル非表示

			modal.style.display = 'none'
		})
		// モーダル外をクリックしていた場合閉じる
		window.addEventListener('click', function (event) {
			if (event.target == modal) {
				modal.style.display = 'none'
			}
		})
	})
}
// export function test () {
// 	// 開始時間と終了時間を取得
// 	fetch('/tasks')
// 		// レスポンスのJSONを解析
// 		.then(resonse => response.json())
// 		.then(mydata => {
// 			//JSONオブジェクトから任意のプロパティを取り出す
// 			console.log(mydata);
// 		})
judgeTime()
