const getCheckBox = document.getElementById('tasks');
const getTracker = document.getElementById('tracker');
const dingSound = new Audio('audio/dingsound.mp3');

getCheckBox.addEventListener('change', () => {
    if (getCheckBox.checked) {
        console.log('True')
        dingSound.play()
    } else{
        console.log('False')
    }
})