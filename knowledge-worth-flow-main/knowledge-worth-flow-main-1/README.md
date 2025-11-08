# Knowledge Worth Flow

This project is a web application designed to provide users with access to various online courses across different domains and topics. The application features a clean and modern interface built with React and styled using Tailwind CSS.

## Features

- Main landing page with a "Start Learning" button that redirects to the courses page.
- Courses page displaying a list of available courses, each represented by a course card.
- Responsive design that works well on both desktop and mobile devices.

## Project Structure

```
knowledge-worth-flow-main
├── src
│   ├── pages
│   │   ├── index.tsx         # Main landing page
│   │   └── courses.tsx       # Courses listing page
│   ├── components
│   │   ├── CourseCard.tsx     # Component for individual course cards
│   │   └── StartLearningButton.tsx # Component for the "Start Learning" button
│   ├── lib
│   │   └── utils.ts           # Utility functions
│   ├── hooks
│   │   └── useCourses.ts      # Custom hook for managing courses data
│   └── index.css              # Global CSS styles
├── tailwind.config.ts         # Tailwind CSS configuration
├── package.json               # npm configuration file
├── tsconfig.json              # TypeScript configuration file
└── README.md                  # Project documentation
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd knowledge-worth-flow-main
   ```

3. Install the dependencies:
   ```
   npm install
   ```

## Usage

To start the development server, run:
```
npm run dev
```

Open your browser and navigate to `http://localhost:3000` to view the application.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.