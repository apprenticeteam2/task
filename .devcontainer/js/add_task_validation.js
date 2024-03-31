export function validation() {
	// インプット要素をDOMでとってくる。
	// インプットがあった場合、イベント発生。
	function validateTime(event) {
		const messageElement = document.getElementById('validationMessage')
		// startDateTimeの中身は、14:35の形式。
		const startDateTime = document.getElementById('startTimeAdd').value
		const endDateTime = document.getElementById('endTimeAdd').value
		// 時間を分単位に変換する関数
		function convertToMinutes(time) {
			let [hours, minutes] = time.split(':').map((num) => parseInt(num, 10))
			return hours * 60 + minutes
		}

		// 開始時間と終了時間を比較するため、時間を分単位に変更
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

	// 入力フィールドとフォームの変更に対するイベントリスナーを設定。

	document.getElementById('startTimeAdd').addEventListener('input', validateTime)
	document.getElementById('endTimeAdd').addEventListener('input', validateTime)
	document.querySelector('form').addEventListener('submit', validateTime)
}
validation()
