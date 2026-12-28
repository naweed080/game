const clock = document.querySelector('#clock')
const circle = document.querySelector('#circle')
const result = document.querySelector('#result')

let second = 20
let count = 0

let isplayed = false

function play() {
    isplayed = true
    circle.innerHTML = count
    let id = setInterval(function() {
        if (second >= 1) {
            second--
            clock.innerHTML = `00:${second}`
        }
        else {
            isplayed = false
            second = 10
            circle.innerHTML = `00:10`
            circle.innerHTML = `START AGAIN`
            result.innerHTML = `Last Record: ${count}`
            count = 0
            clearInterval(id)
        }

    }, 1000);

    let positionInterval = setInterval(function () {
        if (isplayed == true) {
            let topRandom = Math.floor(Math.random() * 80)
            let leftRandom = Math.floor(Math.random() * 80)
            let size = Math.random() * 2
            circle.style.top = topRandom + 'vh'
            circle.style.left = leftRandom + 'vw'
            circle.style.scale = size
        }
        else {
            circle.style.top = 50 + 'vh'
            circle.style.left = 50 + 'vw'
            clearInterval(positionInterval)
        }
    }, 500)
}

function counter () {
    count++
    circle.innerHTML = count
}
circle.addEventListener('click', function () {
    if(isplayed) {
        counter()
    }
    else {
        play()
    }
})
