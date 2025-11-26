let orderLink = document.querySelector('#orderLink')
let orderModal = document.querySelector('#orderModal')
let orderForm = document.querySelector('#orderForm')
let closeModal = document.querySelector('.close')

orderLink.addEventListener('click', function(e) {
    e.preventDefault()
    orderModal.style.display = 'block'
})

closeModal.addEventListener('click', function() {
    orderModal.style.display = 'none'
})

window.addEventListener('click', function(event) {
    if (event.target == orderModal) {
        orderModal.style.display = 'none'
    }
})

orderForm.addEventListener('submit', function(e) {
    e.preventDefault()
    orderModal.style.display = 'none'
    alert('Sifarisiniz ugurla qeyd edildi!')
    orderForm.reset()
})

