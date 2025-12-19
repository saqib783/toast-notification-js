let successBtn = document.getElementById('successBtn');
let errorBtn = document.getElementById('errorBtn');
let invalidBtn = document.getElementById('invalidBtn');
let toastContainer = document.querySelector('.toast-container');


function createToast(type,message){
let div = document.createElement('div')
div.classList.add('toast')
div.classList.add(type);
div.innerText = message;
  toastContainer.appendChild(div);
setTimeout(()=>{
    div.remove();
}, 2000)


}



// Success button
successBtn.addEventListener('click', () => {
  createToast('success', 'Success! Operation completed');
});

// Error button
errorBtn.addEventListener('click', () => {
  createToast('error', 'Error! Something went wrong');
});

// Invalid button
invalidBtn.addEventListener('click', () => {
  createToast('invalid', 'Invalid input provided');
});