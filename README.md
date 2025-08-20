# RESTful CRUD Application with Firebase Authentication

A web application that demonstrates CRUD operations on a RESTful API with Firebase phone authentication.

## Features

- 🔒 Phone number authentication using Firebase
- 📱 Responsive design for all devices
- 🔄 Full CRUD operations (Create, Read, Update, Delete)
- 📝 Form validation and error handling
- ⚡ Real-time updates

## Prerequisites

- A modern web browser
- Firebase account
- Basic knowledge of HTML, CSS, and JavaScript

## Setup Instructions

### 1. Set up Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" and follow the setup wizard
3. After creating the project, click on the web icon (</>) to add a web app
4. Register your app with a nickname
5. Copy the Firebase configuration object

### 2. Configure Firebase

1. Open `firebase-config.js`
2. Replace the placeholder values with your Firebase config:
   ```javascript
   const firebaseConfig = {
       apiKey: "YOUR_API_KEY",
       authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
       projectId: "YOUR_PROJECT_ID",
       storageBucket: "YOUR_PROJECT_ID.appspot.com",
       messagingSenderId: "YOUR_SENDER_ID",
       appId: "YOUR_APP_ID"
   };
   ```

### 3. Enable Phone Authentication

1. In Firebase Console, go to Authentication > Sign-in method
2. Enable "Phone" authentication
3. Save the changes

### 4. Set up reCAPTCHA

1. In Firebase Console, go to Authentication > Settings
2. Under "Authorized domains", add any domains you'll be testing on
   - For local testing, add `localhost`
   - For production, add your domain

### 5. Run the Application

#### Option 1: Simple Local Server
1. Install a simple HTTP server if you don't have one:
   ```bash
   npm install -g http-server
   ```
2. Navigate to the project directory and run:
   ```bash
   http-server -p 8080
   ```
3. Open `http://localhost:8080` in your browser

#### Option 2: VS Code Live Server
1. Install the "Live Server" extension in VS Code
2. Right-click on `index.html` and select "Open with Live Server"

## Usage

1. Open the application in your web browser
2. Click "Login with Phone"
3. Enter your phone number (with country code, e.g., +1234567890)
4. Enter the OTP sent to your phone
5. Once logged in, you can:
   - View all items
   - Add new items
   - Edit existing items
   - Delete items

## API Documentation

This application uses the public REST API from [RESTful API](https://restful-api.dev/).

### Endpoints

- `GET /objects` - Get all objects
- `GET /objects/{id}` - Get a specific object
- `POST /objects` - Create a new object
- `PUT /objects/{id}` - Update an object
- `DELETE /objects/{id}` - Delete an object

## Deployment

### Deploy to Firebase Hosting

1. Install Firebase CLI:
   ```bash
   npm install -g firebase-tools
   ```

2. Login to Firebase:
   ```bash
   firebase login
   ```

3. Initialize Firebase in your project:
   ```bash
   firebase init hosting
   ```
   - Select your Firebase project
   - Set `public` as your public directory
   - Configure as a single-page app: Yes
   - Set up automatic builds and deploys: No

4. Deploy to Firebase:
   ```bash
   firebase deploy --only hosting
   ```

5. Your app will be deployed to: `https://YOUR_PROJECT_ID.web.app`

## Security Considerations

- Never commit your Firebase config to version control in a production environment
- Set up proper Firebase Security Rules
- Enable App Check in Firebase Console
- Set up proper CORS policies for production

## Troubleshooting

### reCAPTCHA Container Error
If you see errors about the reCAPTCHA container:
1. Make sure you've added your domain to Firebase Authorized domains
2. Ensure you're accessing the app via `http://localhost` or your domain, not the `file://` protocol

### CORS Issues
If you encounter CORS errors:
1. Make sure you're running the app through a web server, not directly from the file system
2. Check that your Firebase domain is properly configured

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
