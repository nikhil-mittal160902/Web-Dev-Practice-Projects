let pwdField = document.querySelector('#generatedPwd')
let generateBtn = document.querySelector('#generate')
let copyBtn = document.querySelector('#copy')
let ssCheck = document.querySelector('#specialSymbol')
let numCheck = document.querySelector('#number')
let rangeSlider = document.querySelector('#range')
let rangeValue = document.querySelector('#rangeValue')

let ss = '!@#$%^&*()_=+*/,./;<>?:'
let num = '1234567890'
let char = 'QWERTYUIOPASDFGHJKLZXCVBNMqwertyuiopasdfghjklzxcvbnm'

rangeSlider.value = 0

rangeSlider.addEventListener('input', function() {
    rangeValue.innerHTML = rangeSlider.value
})

copyBtn.addEventListener('click', function() {
    navigator.clipboard.writeText(pwdField.value)
})

generateBtn.addEventListener('click', function() {
    let pwdLength = rangeSlider.value
    let isSSCheck = ssCheck.checked
    let isNumCheck = numCheck.checked
    
    
    let parts = 1 + isSSCheck + isNumCheck
    let generatedPwd = ''
    
    if(isSSCheck) {
        for(let i=0; i<pwdLength/parts; i++) {
            generatedPwd += ss[Math.floor(Math.random()*ss.length)]
        }
    }
    if(isNumCheck) {
        for(let i=0; i<pwdLength/parts; i++) {
            generatedPwd += num[Math.floor(Math.random()*num.length)]
        }
    }
    let charNeeded = generatedPwd.length
    for(let i=0; i<pwdLength - charNeeded; i++) {
        generatedPwd += char[Math.floor(Math.random()*char.length)]
    }
    
    let shuffledPwd = shufflePwd(generatedPwd)
    pwdField.value = shuffledPwd
})

function shufflePwd(pwd) {
    let arr = pwd.split('')
    console.log(arr)
    for(let i=arr.length-1; i>0; i--) {
        let j = Math.floor(Math.random()*(i+1))
        let temp = arr[i]
        arr[i] = arr[j]
        arr[j] = temp
    }
    return arr.join('')
}