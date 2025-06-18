# Booking.com Clone

Next.js, TypeScript, Firebase, Tailwind CSS

## System Requirements

- Node.js 18.0.0 or higher
- npm or yarn
- Firebase account

## Installation

1. Clone repository:
```bash
git clone <repository-url>
cd booking-clone-next
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Create environment file:
Create a `.env` file in the root directory and add the following environment variables:
```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
NEXT_PUBLIC_API_DOMAIN=your_domain
```

4. Run development server:
```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
booking-clone-next/
+-- src/
�   +-- app/                 # Main application directory
�   �   +-- components/      # Components
�   �   +-- context/        # Context providers
�   �   +-- utils/          # Utility functions
�   �   +-- ...
�   +-- public/             # Static files
�   +-- ...
+-- .env             # Environment variables
+-- package.json
+-- ...
```

## Key Features

- Login/Register with Firebase Authentication
- Personal information management
- Hotel booking
- Booking management
- Hotel management (for hotel owners)
- Responsive design

## Technologies Used

- [Next.js](https://nextjs.org/) - React framework
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Firebase](https://firebase.google.com/) - Backend services
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [Font Awesome](https://fontawesome.com/) - Icons

## Scripts

- `npm run dev` - Run development server
- `npm run build` - Build application for production
- `npm run start` - Run built application
- `npm run lint` - Check code for errors

## Contributing

Contributions are welcome! Please feel free to create a pull request or issue to contribute.

## License

MIT License
