# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

`backweb` is a **Netflix Eureka Service Registry** built with Spring Boot 4.1.0 and Java 21. It is the service-discovery backbone for a microservices system that includes sibling services `Getway` (API Gateway) and `Auth-service`.

## Commands

Use the Maven wrapper (`mvnw.cmd` on Windows):

```bash
# Build
mvnw clean package

# Run (starts on port 8761)
mvnw spring-boot:run

# Run all tests
mvnw test

# Run a specific test class
mvnw test -Dtest=BackwebApplicationTests
```

The Eureka dashboard is available at `http://localhost:8761/` when running.

## Architecture

This is a **standalone Eureka Server** — a single-class application with minimal configuration:

- `BackwebApplication.java` — Entry point; `@SpringBootApplication` + `@EnableEurekaServer`. Nothing else belongs here.
- `application.properties` — All server and Eureka config lives here. Key settings:
  - `server.port=8761`
  - `eureka.client.register-with-eureka=false` — This server does not self-register.
  - `eureka.client.fetch-registry=false` — Does not pull registry from peers (standalone mode).

## Key Constraints

- **Java 21** is the target version (JDK 24 is installed locally but compile target is 21).
- **Spring Boot 4.1.0 / Spring Cloud 2025.1.2** — Do not mix older Spring Cloud BOM versions; compatibility breaks easily.
- This service has **no REST controllers, no business logic, and no persistence** — it should stay that way unless a specific feature requires it.
- All client microservices (`Getway`, `Auth-service`) point their `eureka.client.service-url.defaultZone` to `http://localhost:8761/eureka/`.
