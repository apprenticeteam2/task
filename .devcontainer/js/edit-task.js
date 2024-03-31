export function editTaskValidation() {
	function validateTime(event) {
		console.log('接続')
		const messageElement = document.getElementById('validationMessage')
		const startDateTime = document.getElementById('startTimeEdit').value
		//16:35
		const endDateTime = document.getElementById('endTimeEdit').value
		function convertToMinutes(time) {
			let [hours, minutes] = time.split(':').map((num) => parseInt(num, 10))
			return hours * 60 + minutes
		}

		// 開始時間と終了時間を比較するため、分単位に変更

		const startTimeMinutes = convertToMinutes(startDateTime)
		const endTimeMinutes = convertToMinutes(endDateTime)

		// 終了時間が開始時間よりも早い場合
		if (startTimeMinutes > endTimeMinutes && startTimeMinutes != NaN && endTimeMinutes != NaN) {
			// エラーメッセージを表示
			messageElement.textContent = '開始時間は、終了時間よりも以前の時間にしてください。'
			// エラーがある場合、フォームの送信を阻止。
			if (event) event.preventDefault()
		} else {
			// エラーメッセージはなし。
			messageElement.textContent = ''
		}
	}

	// インプット要素をDOMでとってくる。
	// インプットがあった場合、イベント発生。
	document.getElementById('startTimeEdit').addEventListener('change', validateTime)
	document.getElementById('endTimeEdit').addEventListener('change', validateTime)
	document.getElementById('delete-button').addEventListener('click', function () {
		document.getElementById('delete-form').submit()
	})
	document.querySelector('form').addEventListener('submit', validateTime)

	//  function (event) {
	// 	// バリデーション実行
	// 	validateTime();
	// 	if (messageElement.textContent !== '') {
	// 		// エラーメッセージがあれば送信を停止

	// 	}
}

editTaskValidation()
