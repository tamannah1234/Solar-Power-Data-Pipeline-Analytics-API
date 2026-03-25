# Solar Power Data Engineering Project

This project demonstrates a **Data Engineering pipeline** using solar power generation data from Kaggle. The dataset was loaded from CSV into MySQL and exposed using REST APIs built with Node.js and Express.

## 🚀 Project Overview

- Dataset downloaded from Kaggle (CSV format)
- Data loaded into MySQL database
- Built REST APIs for CRUD operations
- Implemented filtering and prediction endpoints
- Used environment variables for database configuration

## 📊 Dataset Columns

The dataset contains the following parameters:

| Column Name | Description |
|-------------|-------------|
| MODULE_TEMP | Solar panel module temperature |
| Amb_Temp | Ambient temperature |
| WIND_Speed | Wind speed |
| IRR_Wm2 | Solar irradiance |
| DC_Current_Amps | DC current generated |
| AC_Ir_Amps | AC phase R current |
| AC_Iy_Amps | AC phase Y current |
| AC_Ib_Amps | AC phase B current |

## 🛠️ Tech Stack

- Node.js
- Express.js
- MySQL
- dotenv
- CORS

## ⚙️ Features

- Load solar power dataset from MySQL
- Filter data using temperature
- Perform CRUD operations
- Predict solar power output
- REST API-based data pipeline

## 📡 API Endpoints

### Get All Data
GET /api/solar-data

### Filter by Temperature
GET /api/solar-data/temp/:temp

### Predict Solar Power
POST /api/predict-power

## ⚙️ Setup

1. Install dependencies

npm install


2. Create `.env`

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=SolarPowerDB
PORT=5000


3. Run server

node server.js


## 📊 Data Engineering Concepts Used

- Data ingestion (CSV → MySQL)
- Data transformation
- Data querying
- REST API data pipeline
- CRUD operations
- Environment configuration

## 🎯 Project Objective

Build a scalable backend system to process solar power generation data and provide APIs for analytics and prediction.
