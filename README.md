# Concept-wise Weakness Analyzer for Students

A React.js frontend application to help students track and analyze their understanding of different subjects and topics.

## Features

### Authentication
- User Registration & Login
- Form validation
- Secure password storage
- Auto-redirect after registration

### Dashboard
- Total subjects and topics count
- Weak, Average, and Strong topics statistics
- Completion rate percentage
- Quick insights and recommendations

### Subject & Topic Management
- Add/Delete subjects
- Add/Delete topics with understanding levels (Weak/Average/Strong)
- Edit topic levels inline
- Search topics by name
- Filter topics by level (All/Weak/Average/Strong)
- Keyboard shortcuts (Enter to add)

### Analysis Page
- Visual progress bar showing topic distribution
- Subject-wise breakdown with statistics
- Focus areas highlighting weak topics
- Percentage calculations

### Profile & Settings
- User profile with avatar
- Export data as JSON
- Clear all data option
- Personal statistics overview

### UI/UX Features
- Modern gradient design
- Color-coded topics (Red/Orange/Green)
- Smooth animations and transitions
- Responsive layout for mobile
- Emoji icons for better visual appeal
- Hover effects and interactive elements

## Installation & Setup

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open your browser and navigate to:
```
http://localhost:3000
```

## Usage

1. **Register**: Create a new account with name, email, and password (min 6 characters)
2. **Login**: Sign in with your credentials
3. **Dashboard**: View summary statistics and insights
4. **Subjects & Topics**: 
   - Add new subjects
   - Add topics under each subject
   - Mark topics as Weak, Average, or Strong
   - Edit topic levels by clicking the edit icon
   - Search and filter topics
   - Delete subjects or topics as needed
5. **Analysis**: View visual breakdown and identify focus areas
6. **Profile**: Export your data or manage settings

## Color Coding

- **Red**: Weak topics (need more focus)
- **Orange**: Average topics (moderate understanding)
- **Green**: Strong topics (well understood)

## Data Storage

All data is stored in browser's localStorage. Each user's data is isolated by their email address.

## Technologies Used

- React.js 18
- React Router 6
- LocalStorage API
- CSS3 with Gradients and Animations
