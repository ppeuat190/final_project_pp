// Gets elements from the HTML.
const form = document.getElementById('user-form');

const displayName = document.getElementById('display-name');
const displayEmail = document.getElementById('display-email');
const displayColor = document.getElementById('display-color');
const profileImage = document.getElementById('profile-image');
const themeButton = document.getElementById('theme-button');

// Creates a status message for loading and errors.
const statusMessage = document.createElement('p');
statusMessage.id = 'api-status';
statusMessage.setAttribute('role', 'status');
form.before(statusMessage);

// Displays a greeting message.
function displayMessage(name) {
  return `Hello, ${name}! Welcome to your profile.`;
}

// Creates a closure containing user information.
function userProfile(name, email, color) {
  return function() {
    return {
      name: name,
      email: email,
      color: color
    };
  };
}

// Displays profile information received from the API.
function displayProfile(profile) {
  displayName.textContent = profile.name;
  displayEmail.textContent = profile.email;
  displayColor.textContent = profile.color;
  displayColor.style.color = profile.color;
}

// Retrieves dashboard items from the Express API.
async function loadItems() {
  statusMessage.textContent = 'Loading dashboard data...';

  try {
    const response = await fetch('/api/items');

    if (!response.ok) {
      throw new Error('Unable to load dashboard data.');
    }

    const data = await response.json();

    if (data.items.length > 0) {
      displayProfile(data.items[data.items.length - 1]);
    }

    statusMessage.textContent = data.message;
  } catch (error) {
    statusMessage.textContent =
      'Unable to connect to the server. Please try again.';
    console.error(error);
  }
}

// Sends new profile information to the Express API.
form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const color = document.getElementById('color').value.trim();

  const profilePicture =
    document.getElementById('profile-picture').files[0];

  // Validates user input.
  if (!name || !email.includes('@') || !color) {
    statusMessage.textContent =
      'Please enter a valid name, email, and favorite color.';
    return;
  }

  // Creates a profile using the existing closure.
  const getUserProfile = userProfile(name, email, color);
  const profile = getUserProfile();

  statusMessage.textContent = 'Saving your profile...';

  try {
    // Sends profile information to the backend.
    const response = await fetch('/api/items', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(profile)
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Unable to save profile.');
    }

    // Updates the dashboard using the API response.
    displayProfile(data.item);

    console.log(displayMessage(name));

    // Updates the profile picture locally.
    if (profilePicture) {
      profileImage.src = URL.createObjectURL(profilePicture);
    }

    statusMessage.textContent = data.message;

  } catch (error) {
    statusMessage.textContent =
      'Error saving profile. Please try again.';
    console.error(error);
  }
});

// Dark/light mode functionality.
themeButton.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');

  if (document.body.classList.contains('dark-mode')) {
    themeButton.textContent = 'Light Mode';
  } else {
    themeButton.textContent = 'Dark Mode';
  }
});

// Loads dashboard data when the page opens.
loadItems();
