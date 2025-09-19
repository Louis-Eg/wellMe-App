const apiUrl = "https://wellme-api.onrender.com/";
const signupUrl = "https://wellme-api.onrender.com/api/wellme/user/signup";
const loginPageUrl = "https://wellme-api.onrender.com/api/wellme/user/login";
const setupUrl = "https://wellme-api.onrender.com/api/wellme/user/setup-profile";
const editUrl = "https://wellme-api.onrender.com/api/wellme/user/edit-profile";
const homeUrl = "https://wellme-api.onrender.com/api/wellme/auth/home";
const healthUrl = "https://wellme-api.onrender.com/api/wellme/auth/health-tips";
const fruitUrl = "https://wellme-api.onrender.com/api/wellme/auth/fruit";
const handwashUrl = "https://wellme-api.onrender.com/api/wellme/auth/hand-wash";


document.addEventListener('DOMContentLoaded', () => {
  const signupButton = document.getElementById('signupButton');

  if (signupButton) {
    signupButton.addEventListener('click', async (event) => {
      event.preventDefault();

      const fullName = document.getElementById('name')?.value;
      const email = document.getElementById('email')?.value;
      const username = document.getElementById('username')?.value;
      const password = document.getElementById('password')?.value;
      const confirmPassword = document.getElementById('confirm-password')?.value;

      if (!fullName || !email || !username || !password || !confirmPassword) {
        alert('Please fill in all fields');
        return;
      }

      try {
        const response = await fetch(signupUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            fullName,
            email,
            username,
            password,
            confirmPassword,
          }),
        });

        if (response.ok) {
          const data = await response.json();
          console.log('Sign up successful:', data);

          
          loadLoginHtml();
        } else {
          const errorMessage = await response.text();
          console.error('Sign up failed:', errorMessage);
          alert('Sign up failed: ' + errorMessage);
        }
      } catch (error) {
        console.error('Error during sign up:', error);
        alert('Network error. Please try again.');
      }
    });
  } else {
    console.error('signupButton element not found');
  }
});

const loadLoginHtml = () => {
  window.location.href = "login.html";
};