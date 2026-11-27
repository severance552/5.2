'use strict';

const buttonAuth = document.querySelector('.button-auth');
const modalAuth = document.querySelector('.modal-auth');
const closeAuth = document.querySelector('.close-auth');
const logInForm = document.querySelector('#logInForm');
const loginInput = document.querySelector('#login');
const passwordInput = document.querySelector('#password');
const userName = document.querySelector('.user-name');
const buttonOut = document.querySelector('.button-out');

const STORAGE_KEY = 'gloDelivery';
let login = localStorage.getItem(STORAGE_KEY);

function resetFieldError(input) {
	input.style.borderColor = '';
	input.classList.remove('input-error');
}

function resetAuthErrors() {
	resetFieldError(loginInput);
	resetFieldError(passwordInput);
}

function toggleModalAuth() {
	resetAuthErrors();
	modalAuth.classList.toggle('is-open');

	if (modalAuth.classList.contains('is-open')) {
		disableScroll();
	} else {
		enableScroll();
	}
}

function closeAuthOnBackdrop(event) {
	if (event.target.classList.contains('is-open')) {
		toggleModalAuth();
	}
}

function onLoginInput() {
	resetFieldError(loginInput);
}

function onPasswordInput() {
	resetFieldError(passwordInput);
}

function authorized() {
	function logOut() {
		login = null;
		localStorage.removeItem(STORAGE_KEY);

		buttonAuth.style.display = '';
		userName.style.display = '';
		userName.textContent = '';
		buttonOut.style.display = '';

		buttonOut.removeEventListener('click', logOut);
		logInForm.reset();
		checkAuth();
	}

	userName.textContent = login;
	buttonAuth.style.display = 'none';
	userName.style.display = 'inline';
	buttonOut.style.display = 'flex';

	buttonOut.addEventListener('click', logOut);
}

function notAuthorized() {
	function logIn(event) {
		event.preventDefault();

		const loginValue = loginInput.value.trim();
		const passwordValue = passwordInput.value.trim();

		if (!loginValue) {
			loginInput.style.borderColor = '#ff0000';
			loginInput.classList.add('input-error');
		}

		if (!passwordValue) {
			passwordInput.style.borderColor = '#ff0000';
			passwordInput.classList.add('input-error');
		}

		if (loginValue && passwordValue) {
			login = loginValue;
			localStorage.setItem(STORAGE_KEY, login);

			toggleModalAuth();

			buttonAuth.removeEventListener('click', toggleModalAuth);
			closeAuth.removeEventListener('click', toggleModalAuth);
			modalAuth.removeEventListener('click', closeAuthOnBackdrop);
			logInForm.removeEventListener('submit', logIn);
			loginInput.removeEventListener('input', onLoginInput);
			passwordInput.removeEventListener('input', onPasswordInput);

			logInForm.reset();
			checkAuth();
		} else {
			if (!loginValue) {
				loginInput.focus();
			} else {
				passwordInput.focus();
			}
		}
	}

	buttonAuth.addEventListener('click', toggleModalAuth);
	closeAuth.addEventListener('click', toggleModalAuth);
	modalAuth.addEventListener('click', closeAuthOnBackdrop);
	logInForm.addEventListener('submit', logIn);
	loginInput.addEventListener('input', onLoginInput);
	passwordInput.addEventListener('input', onPasswordInput);
}

function checkAuth() {
	if (login) {
		authorized();
	} else {
		notAuthorized();
	}
}

checkAuth();
