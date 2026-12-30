const getCheckBox = document.getElementById('tasks');
const getTracker = document.getElementById('tracker');
const dingSound = new Audio('audio/dingsound.mp3');
let totalMinutes = 0;

getCheckBox.addEventListener('change', () => {
    if (getCheckBox.checked) {
        console.log('True')
        dingSound.play()
        totalMinutes += 67
        showProgress()
    } else {
        console.log('False')
        totalMinutes -= 67
        showProgress()
    }
})

function showProgress() {
    const hour = Math.floor(totalMinutes / 60);
    const minute = totalMinutes % 60;

    let hourWord = 'hours';
    if (hour === 1) {
        hourWord = 'hour';
    }

    let minuteWord = 'minutes';
    if (minute === 1) {
        minuteWord = 'minute'
    }

    getTracker.textContent = `${hour} ${hourWord} and ${minute} ${minuteWord}`

} 