const hoursElement = document.getElementById('hours')
const minuteElemnet = document.getElementById('minutes')
const secondsElement = document.getElementById('seconds')

function newTime() {

    const date = new Date();

    const hours = date.getHours()
    const minutes = date.getMinutes()
    const seconds = date.getSeconds()

    hoursElement.textContent = fixTime(hours)
    minuteElemnet.textContent = fixTime(minutes)
    secondsElement.textContent = fixTime(seconds)

}

function fixTime(time) {
return time < 10 ? '0' + time : time
}

newTime()
setInterval(newTime,1000)
