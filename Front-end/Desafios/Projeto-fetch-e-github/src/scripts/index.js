import { getUser } from './services/user.js';
import { getRepositories } from './services/repositories.js';

import { user } from './objects/user.js';
import { screen } from './objects/screen.js';

document.getElementById('btn-search').addEventListener('click', () => {
    const userName = document.getElementById('input-search').value;

    if (validateRmpptyinput(userName)) return
    getUserData(userName);
});

document.getElementById('input-search').addEventListener('keyup', (e) => {
    const userName = e.target.value;
    const key = e.which || e.keyCode;
    const isEnterKeyPressed = key === 13;

    if (isEnterKeyPressed) {
        if (validateRmpptyinput(userName)) return
        getUserData(userName);
    }
});

function validateRmpptyinput(userName) {
    if (userName.length === 0) {
        alert('Preencha o campo com um nome de usuário do GitHub');
        return true
    }
}

async function getUserData(userName) {

    const userResponse = await getUser(userName)

    if (userResponse.message === 'Not Found') {
        screen.renderNotFound()
        return
    }

    const repositoriesResponse = await getRepositories(userName)

    user.setInfo(userResponse)
    user.setRepositories(repositoriesResponse)

    screen.renderUser(user)
}









// SEM IMPORTAÇÕES:

// async function user(userName) {
//     const response = await fetch(`https://api.github.com/users/${userName}/repos`);
//     return await response.json();
// }
// console.log(await user('Rony-Willian'))

// function getUserProfile() {
//     user().then(userData => {
//         console.log(userData)
//     })
// }
// getUserProfile();

// async function repos(userName) {
//     const response = await fetch(`https://api.github.com/users/${userName}/repos?per_page=10`);
//     return await response.json();
// }


// USANDO IMPORTAÇÕES:

// async function user(userName) {
//     const response = await fetch(`${baseUrl}/${userName}`);
//     return await response.json();
// }

// async function repos(userName) {
//     const response = await fetch(`${baseUrl}/${userName}/repos?per_page=${repositoriesQuantity}`);
//     return await response.json();
// }