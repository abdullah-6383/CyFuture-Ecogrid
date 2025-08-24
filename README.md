# EcoGridX Web - Smart Grid Management Platform

A comprehensive web application for smart grid management, featuring both administrative and user interfaces for monitoring, managing, and optimizing electrical grid operations.

## 🚀 Features

### Admin Dashboard (`/demo/admin`)
- **Real-time Grid Monitoring**: Live transformer status and grid health indicators
- **AI-Powered Analytics**: Predictive maintenance and consumption forecasting
- **Grid Rush Hour Management**: Demand response program coordination
- **Comprehensive Reporting**: Grid performance metrics and analytics

### User Portal (`/demo/user`)
- **Smart Meter Dashboard**: Real-time consumption monitoring with live updates
- **Grid Rush Hour Participation**: Earn credits by reducing consumption during peak hours
- **Notifications & Grievances**: Stay informed about grid events and report issues
- **Detailed Smart Meter Data**: 
  - Instantaneous electrical parameters (voltage, current, power factor)
  - Event & status monitoring
  - Billing & tariff breakdown
  - Communication status

## 🛠️ Technology Stack

- **Frontend**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS with custom animations
- **State Management**: React Hooks with localStorage persistence
- **AI Models**: Python-based predictive maintenance and solar forecasting
- **Real-time Updates**: Simulated live data with configurable intervals

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn package manager
- Modern web browser

## 🚀 Getting Started

### 1. Clone the Repository
```bash
git clone <your-github-repo-url>
cd ecogridx-web
```

### 2. Install Dependencies
```bash
npm install
# or
yarn install
```

### 3. Run the Development Server
```bash
npm run dev
# or
yarn dev
```

### 4. Open Your Browser
Navigate to [http://localhost:3000](http://localhost:3000)

## 🎯 Demo Access

### Try Demo Options
- **Admin Side**: `/demo/admin` - Grid management and monitoring
- **User Side**: `/demo/user` - Consumer portal and smart meter interface

### Demo Credentials
- **EB Account Number**: Any 10-digit number (e.g., 1234567890)
- **Phone Number**: Any 10-digit number (e.g., 9876543210)

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_API_URL=your_api_url_here
```

### Customization
- Modify `tailwind.config.js` for theme customization
- Update `next.config.js` for Next.js configuration
- Edit component files in `components/` directory

## 📁 Project Structure

```
ecogridx-web/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── demo/              # Demo pages
│   │   ├── admin/         # Admin dashboard
│   │   └── user/          # User portal
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Landing page
├── components/             # Reusable components
│   ├── demo/              # Demo-specific components
│   ├── icons/             # Icon components
│   └── landing/           # Landing page components
├── alertmodel/             # AI models and ML components
├── public/                 # Static assets
└── package.json            # Dependencies and scripts
```

## 🎨 Key Components

### Smart Meter Dashboard
- Live meter reading updates every 5 seconds
- Visual indicators for real-time data
- Historical usage charts and analytics

### Grid Rush Hour System
- Automated baseline calculation (3-hour average)
- Credit calculation: ₹5 per kWh saved
- Real-time participation tracking

### Notification System
- Grid alerts and maintenance notifications
- Grievance submission and tracking
- Real-time status updates

## 🚀 Deployment

### Build for Production
```bash
npm run build
# or
yarn build
```

### Start Production Server
```bash
npm start
# or
yarn start
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- The smart grid community for inspiration and insights

## 📞 Support

For support and questions, please open an issue in the GitHub repository or contact the development team.

---

**EcoGridX Web** - Empowering the future of smart grid management through intelligent technology and user-centric design.
