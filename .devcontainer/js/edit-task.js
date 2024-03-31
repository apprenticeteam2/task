export function editTaskValidation() {
	function validateTime(event) {
		console.log('接続');
		const messageElement = document.getElementById("validationMessage");
		const startDateTime = document.getElementById("startTimeEdit").value;
		//16:35
		const endDateTime = document.getElementById("endTimeEdit").value;
		function convertToMinutes(time) {
			let [hours, minutes] = time.split(':').map(num => parseInt(num, 10));
			return hours * 60 + minutes;
		}

		// 開始時間と終了時間を比較するため、分単位に変更

		const startTimeMinutes = convertToMinutes(startDateTime);
		const endTimeMinutes = convertToMinutes(endDateTime);

		// 通常通り、開始時間が終了時間よりも早い場合。
		if (startTimeMinutes < endTimeMinutes) {
			// 問題がない場合、エラーメッセージはなし。
			messageElement.textContent = '';

			// 開始時間が終了時間よりも遅い場合。
		} else {
			// エラーメッセージを表示
			messageElement.textContent = '開始時間は、終了時間よりも以前の時間にしてください。';
			console.log(event);
			if (event) event.preventDefault();
			// 問題がある場合、フォームの送信を停止

		}
	}

// インプット要素をDOMでとってくる。
// インプットがあった場合、イベント発生。
	document.getElementById("startTimeEdit").addEventListener("change", validateTime);
	document.getElementById("endTimeEdit").addEventListener("change", validateTime);
	document.getElementById("delete-button").addEventListener("click", function() {
		document.getElementById("delete-form").submit();
	});
	document.querySelector("form").addEventListener("submit", validateTime);

	//  function (event) {
	// 	// バリデーション実行
	// 	validateTime();
	// 	if (messageElement.textContent !== '') {
	// 		// エラーメッセージがあれば送信を停止

	// 	}

}

editTaskValidation();
