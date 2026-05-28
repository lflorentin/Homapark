# HomaPark

![Vue.js](https://img.shields.io/badge/Vue.js-2.x-42b883?style=for-the-badge\&logo=vue.js\&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge\&logo=node.js\&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-336791?style=for-the-badge\&logo=postgresql\&logoColor=white)
![AWS](https://img.shields.io/badge/AWS-Cloud-orange?style=for-the-badge\&logo=amazonaws\&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-black?style=for-the-badge\&logo=jsonwebtokens)
![Swagger](https://img.shields.io/badge/API-Swagger-85ea2d?style=for-the-badge\&logo=swagger\&logoColor=black)
![License Plate Recognition](https://img.shields.io/badge/AI-License%20Plate%20Recognition-blue?style=for-the-badge)

## Smart Residential Vehicle Access Platform

## Executive Summary

HomaPark is a full-stack web application designed to manage residential vehicle access using AI-powered license plate recognition.

The platform acts as a modern digital portal where residents can:

* Register and manage their vehicles
* Handle residential access permissions
* Monitor parking and vehicle-related information
* Interact with an automated parking access ecosystem

The solution is designed to integrate AI-powered vehicle recognition services and AWS cloud infrastructure in order to automate, secure, and modernize residential parking access management.

The project focuses on delivering a scalable and secure smart-parking ecosystem combining:

* Cloud-native architecture
* Automated access control
* AI-driven license plate recognition
* Modern web technologies
* Secure API communication

---

## Project Context

This application was developed as the modernized version of a previous parking management solution.

The objective was to redesign the user experience and prepare the platform for integration with:

* AI vehicle/license plate recognition systems
* Cloud infrastructure hosted on AWS
* Secure residential access management workflows

The project follows a full-stack architecture with a separated frontend and backend.

---

# Solution Architecture

```text
HomaPark
├── homapark-front   → Vue.js frontend application
└── homapark-back    → Node.js / Express backend API
```

---

# Enterprise Technology Stack

## Frontend

* Vue.js 2
* Vuetify
* Vue Router
* Vue i18n
* Axios
* VeeValidate

## Backend

* Node.js
* Express.js
* Sequelize ORM
* PostgreSQL
* JWT Authentication
* Swagger

## Infrastructure & Integrations

* AWS integration (architecture)
* AI-powered vehicle recognition engine
* REST API architecture

---

# Core Business Features

## Identity & Access Management

* User authentication
* Account registration
* Secure login system
* Role management

## Vehicle Lifecycle Management

* Vehicle registration
* Vehicle information management
* Parking access association

## Smart Residential Access Workflow

* Resident vehicle onboarding
* Access authorization management
* Parking ecosystem integration

## Backend Services & API Layer

* RESTful API architecture
* Swagger API documentation
* Modular backend structure
* Middleware-based security handling

---

# Project Structure

## Backend

```text
homapark-back/
├── app/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   └── routes/
├── server.js
└── package.json
```

## Frontend

```text
homapark-front/
├── src/
│   ├── components/
│   ├── views/
│   ├── services/
│   ├── router/
│   ├── store/
│   └── models/
├── public/
└── package.json
```

---

# Installation

## Backend Setup

```bash
cd homapark-back
npm install
npm start
```

## Frontend Setup

```bash
cd homapark-front
npm install
npm run serve
```

---

# API & Authentication

The backend exposes a REST API used by the frontend application.

Authentication and authorization mechanisms are handled through middleware and role-based access logic.

The application architecture was designed to support scalable integrations with external services and cloud-based infrastructure.

---

# Technical & Product Objectives

* Improve residential parking automation
* Simplify vehicle registration workflows
* Secure access management
* Prepare scalable cloud deployment
* Integrate AI recognition services

---

# Scalability & DevOps Roadmap

* Dockerization
* CI/CD pipeline
* AWS deployment automation
* Real-time recognition event handling
* Notification system
* Mobile responsive improvements
* Monitoring & observability

---

---

# Key Technical Highlights

* Full-stack architecture separation
* RESTful API design
* JWT-based authentication system
* PostgreSQL relational data management
* AI-oriented parking access ecosystem
* Cloud-ready architecture
* Modular backend organization
* Frontend internationalization support
* Enterprise-oriented scalable design

---

# Author

Lucas Florentin

Full Stack Developer — JavaScript / Node.js / Cloud / DevOps
