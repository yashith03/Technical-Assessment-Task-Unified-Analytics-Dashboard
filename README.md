# 📊 Unified Analytics Dashboard

A sophisticated, full-stack analytics solution built with **Next.js 16** and **NestJS 11**. This project demonstrates the integration of multiple analytics providers (**Google Analytics 4** & **Mixpanel**) into a unified, reusable frontend dashboard with a secure backend proxy layer and high-performance **Redis** caching.

![Dashboard Preview](https://via.placeholder.com/800x400?text=Analytics+Dashboard+Preview)

## 🎯 Task Objective

The primary goal of this project is to develop **reusable analytics components** that provide deep insights into user behavior while maintaining a clean separation between the frontend presentation and backend data fetching.

<p align="center">
    <img src="darkmode.png" alt="Dark mode" width="360" />
    <img src="lightmode.png" alt="Light mode" width="360" />
</p>

### Analytics Platforms Integrated

*   **Google Analytics 4 (GA4)**: Tracks and reports on website traffic, providing insights into acquisition, engagement, and user demographics.
*   **Mixpanel**: An AI-powered data clarity platform focused on event-based tracking and user behavior analysis.

---

## ✨ Key Features

-   **🔄 Unified API Layer**: A single backend facade that abstracts the complexities of different analytics APIs.
-   **🧩 Reusable Components**: Highly modular React components designed for easy integration into any Next.js project.
-   **⚡ High-Performance Caching**: **Redis-backed** caching layer to minimize external API calls and ensure sub-second response times.
-   **📍 Geographic Insights**: Visualization of active users by city and country.
-   **📈 Real-time Monitoring**: Real-time tracking of active users and daily growth trends.
-   **🛡️ Secure Proxy Architecture**: API keys and service account credentials are kept strictly on the backend, ensuring client-side security.
-   **🌓 Theme Support**: Fully responsive design with native **Dark/Light mode** support.

---

## 🛠️ Technical Stack

### Frontend
-   **Next.js 16 (App Router)**: Modern SSR/SSG framework.
-   **React 19**: Leveraging the latest React features.
-   **Tailwind CSS v4**: Utility-first styling with the newest performance optimizations.
-   **Recharts**: High-performance, interactive data visualization.
-   **Lucide React**: Consistent and beautiful icon set.
-   **Next Themes**: Seamless dark/light mode transitions.

### Backend
-   **NestJS 11**: Progressive Node.js framework for scalable server-side apps.
-   **Redis (ioredis)**: Fast, in-memory data store for caching analytics data.
-   **@nestjs/cache-manager**: Unified caching interface.
-   **@google-analytics/data**: Official Google SDK for GA4.
-   **Axios**: Secure HTTP client for Mixpanel integration.

---

## 📊 Data Visualization

The dashboard provides a comprehensive view of the following metrics:
-   **Real-time Active Users**: Current user sessions across platforms.
-   **Daily Active Users (DAU)**: Engagement trends over time.
-   **Geographic Distribution**: Heatmaps and lists showing users by **Country** and **City**.
-   **Growth Trends**: Percentage comparisons for weekly/daily performance.

---

## 📂 Project Structure

### Full File & Folder Tree

```bash
.
├── backend/                       # NestJS Backend API
│   ├── src/
│   │   ├── analytics/             # Analytics Module
│   │   │   ├── dto/
│   │   │   │   └── analytics-response.dto.ts
│   │   │   ├── providers/         # API Service Providers
│   │   │   │   ├── google-analytics.service.ts
│   │   │   │   └── mixpanel.service.ts
│   │   │   ├── analytics.controller.ts
│   │   │   ├── analytics.module.ts
│   │   │   └── analytics.service.ts # Facade with Caching
│   │   ├── common/
│   │   │   └── redis/             # Caching Infrastructure
│   │   │       └── redis.module.ts
│   │   ├── config/                # App Configurations
│   │   │   └── analytics.config.ts
│   │   ├── app.controller.ts
│   │   ├── app.module.ts
│   │   ├── app.service.ts
│   │   └── main.ts
│   ├── test/                      # E2E Testing Suite
│   ├── .env                       # Environment Variables
│   ├── .env.example               # Example Configuration
│   ├── package.json
│   └── tsconfig.json
├── frontend/                      # Next.js Frontend Application
│   ├── app/                       # App Router & Views
│   │   ├── dashboard/
│   │   │   └── page.tsx           # Dashboard Entry Point
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/                # Modular UI Components
│   │   ├── analytics/             # Provider-specific components
│   │   │   ├── AnalyticsCard.tsx
│   │   │   ├── AnalyticsDashboard.tsx
│   │   │   ├── AnalyticsProvider.tsx
│   │   │   ├── GoogleAnalyticsComponent.tsx
│   │   │   ├── MixpanelAnalyticsComponent.tsx
│   │   │   ├── StatCard.tsx
│   │   │   ├── TrendChart.tsx
│   │   │   └── UsersByLocationChart.tsx
│   │   ├── cards/                 # Container components
│   │   │   ├── CardContainer.tsx
│   │   │   └── MetricCard.tsx
│   │   ├── charts/                # Base Charts (Recharts)
│   │   │   ├── HorizontalBarChart.tsx
│   │   │   └── LineChart.tsx
│   │   ├── ui/                    # Atomic UI Components
│   │   │   ├── ErrorState.tsx
│   │   │   ├── Loader.tsx
│   │   │   └── ThemeToggle.tsx
│   │   └── ThemeProvider.tsx      # Dark mode context
│   ├── lib/                       # Utility configurations
│   │   └── mixpanel.ts
│   ├── services/                  # Frontend API integration
│   │   └── analytics.service.ts
│   ├── .env                       # Frontend Env Vars
│   ├── .env.example               # Example Frontend Env
│   ├── next.config.ts
│   └── package.json
└── README.md                      # Project Documentation
```

---

## 🚀 Getting Started

### 1. Redis Setup (Prerequisite)

Ensure you have a **Redis server** running locally or via Docker:
```bash
docker run -d -p 6379:6379 redis
```

### 2. Backend Setup

1.  **Navigate & Install**:
    ```bash
    cd backend
    npm install
    ```
2.  **Environment Configuration**:
    Copy the example environment file and update with your credentials:
    ```bash
    cp .env.example .env
    ```
    Alternatively, create a `.env` file in the `backend/` directory with the following variables:
    ```env
    PORT=3000
    
    # Redis Configuration
    REDIS_HOST=localhost
    REDIS_PORT=6379
    ...
```
3.  **Run Application**:
    ```bash
    npm run start:dev
    ```

### 3. Frontend Setup

1.  **Navigate & Install**:
    ```bash
    cd frontend
    npm install
    ```
2.  **Environment Configuration**:
    Copy the example environment file:
    ```bash
    cp .env.example .env
    ```
3.  **Run Development Server**:
    ```bash
    npm run dev
    ```
3.  **Access Dashboard**:
    Open [http://localhost:3000/dashboard](http://localhost:3000/dashboard).

---

## 🧩 Component Reusability & Architecture

-   **Caching Strategy**: The `AnalyticsService` implements a "Cache-Aside" pattern. Data is fetched from Redis first; if missing (cache miss), it's pulled from the provider API and then stored in Redis for subsequent requests.
-   **Provider Abstraction**: Both GA4 and Mixpanel services implement a shared data interface, allowing the frontend to consume data regardless of the source.
-   **Atomic Design**: UI components are broken down into small, reusable pieces (e.g., `MetricCard`, `TrendChart`) that can be easily dropped into other projects.

---

## 📽️ Documentation & Demo

For a full explanation of the project, including a walkthrough of the code and a live demonstration of the features, please refer to our **Submission Video**.

---

## ⚖️ Evaluation Criteria Met

-   **Performance**: Optimized with Redis caching.
-   **Security**: Backend-only credentials implementation.
-   **Scalability**: Clean modular architecture using Global Modules.
-   **UI/UX**: Modern dashboard with Tailwind CSS v4 and full accessibility supports.

---
*Technical Evaluation Task - February 2026*
