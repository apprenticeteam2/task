export function validation() {

// インプット要素をDOMでとってくる。
	// インプットがあった場合、イベント発生。
	document.getElementById("startTimeAdd").addEventListener("input", validateTime);
  document.getElementById("endTimeAdd").addEventListener("input", validateTime);
	function validateTime() {
		const messageElement = document.getElementById("validationMessage");
		console.log(messageElement);
		const startDateTime = document.getElementById("startTimeAdd").value;
		//16:35
		console.log(startDateTime);
		const endDateTime = document.getElementById("endTimeAdd").value;
		function convertToMinutes(time) {
			let [hours, minutes] = time.split(':').map(num => parseInt(num, 10));
			return hours * 60 + minutes;
		}

		// 開始時間と終了時間を比較するため、12時間制を24時間制に変更。
		const startTimeMinutes = convertToMinutes(startDateTime);
		const endTimeMinutes = convertToMinutes(endDateTime);

		// 通常通り、開始時間が終了時間よりも早い場合。
		if (startTimeMinutes < endTimeMinutes) {
			// エラーメッセージはなし。
			messageElement.textContent = '';
		// 開始時間が終了時間よりも遅い場合。
		} else {
			// エラーメッセージを表示
			messageElement.textContent = '開始時間は、終了時間よりも以前の時間にしてください。';
		}
	};

}

validation();
