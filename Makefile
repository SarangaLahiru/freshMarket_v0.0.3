# FreshMarket - Makefile
# A comprehensive build and deployment automation for the FreshMarket Next.js application

.PHONY: help install dev build start test lint clean docker-build docker-run docker-dev docker-prod docker-nginx deploy

# Default target
.DEFAULT_GOAL := help

# Colors for output
RED := \033[0;31m
GREEN := \033[0;32m
YELLOW := \033[0;33m
BLUE := \033[0;34m
PURPLE := \033[0;35m
CYAN := \033[0;36m
WHITE := \033[0;37m
NC := \033[0m # No Color

# Project variables
PROJECT_NAME := freshmarket
DOCKER_IMAGE := $(PROJECT_NAME)
DOCKER_TAG := latest
PORT := 3000
DEV_PORT := 3000

# Help target - shows all available commands
help: ## Show this help message
	@echo "$(CYAN)FreshMarket - Available Commands$(NC)"
	@echo "$(YELLOW)================================$(NC)"
	@echo ""
	@echo "$(GREEN)Development Commands:$(NC)"
	@echo "  $(BLUE)install$(NC)     - Install all dependencies"
	@echo "  $(BLUE)dev$(NC)         - Start development server"
	@echo "  $(BLUE)build$(NC)       - Build the application for production"
	@echo "  $(BLUE)start$(NC)       - Start production server"
	@echo "  $(BLUE)test$(NC)        - Run tests"
	@echo "  $(BLUE)lint$(NC)        - Run linting"
	@echo "  $(BLUE)clean$(NC)       - Clean build artifacts and dependencies"
	@echo ""
	@echo "$(GREEN)Docker Commands:$(NC)"
	@echo "  $(BLUE)docker-build$(NC)    - Build Docker image"
	@echo "  $(BLUE)docker-run$(NC)      - Run Docker container"
	@echo "  $(BLUE)docker-dev$(NC)      - Run development with Docker"
	@echo "  $(BLUE)docker-prod$(NC)     - Run production with Docker"
	@echo "  $(BLUE)docker-nginx$(NC)    - Run with Nginx reverse proxy"
	@echo "  $(BLUE)docker-clean$(NC)    - Clean Docker images and containers"
	@echo ""
	@echo "$(GREEN)Deployment Commands:$(NC)"
	@echo "  $(BLUE)deploy$(NC)      - Deploy to production"
	@echo "  $(BLUE)deploy-staging$(NC) - Deploy to staging"
	@echo ""
	@echo "$(GREEN)Utility Commands:$(NC)"
	@echo "  $(BLUE)logs$(NC)        - Show application logs"
	@echo "  $(BLUE)status$(NC)      - Show application status"
	@echo "  $(BLUE)health$(NC)      - Check application health"
	@echo ""

# Development Commands
install: ## Install all dependencies
	@echo "$(GREEN)Installing dependencies...$(NC)"
	@if [ -f pnpm-lock.yaml ]; then \
		echo "$(YELLOW)Using pnpm...$(NC)"; \
		corepack enable pnpm && pnpm install; \
	elif [ -f package-lock.json ]; then \
		echo "$(YELLOW)Using npm...$(NC)"; \
		npm install; \
	else \
		echo "$(RED)No lockfile found. Please run 'npm install' or 'pnpm install' first.$(NC)"; \
		exit 1; \
	fi
	@echo "$(GREEN)Dependencies installed successfully!$(NC)"

dev: ## Start development server
	@echo "$(GREEN)Starting development server...$(NC)"
	@if [ -f pnpm-lock.yaml ]; then \
		pnpm dev; \
	elif [ -f package-lock.json ]; then \
		npm run dev; \
	else \
		echo "$(RED)No lockfile found. Please run 'make install' first.$(NC)"; \
		exit 1; \
	fi

build: ## Build the application for production
	@echo "$(GREEN)Building application for production...$(NC)"
	@if [ -f pnpm-lock.yaml ]; then \
		pnpm build; \
	elif [ -f package-lock.json ]; then \
		npm run build; \
	else \
		echo "$(RED)No lockfile found. Please run 'make install' first.$(NC)"; \
		exit 1; \
	fi
	@echo "$(GREEN)Build completed successfully!$(NC)"

start: ## Start production server
	@echo "$(GREEN)Starting production server...$(NC)"
	@if [ -f pnpm-lock.yaml ]; then \
		pnpm start; \
	elif [ -f package-lock.json ]; then \
		npm start; \
	else \
		echo "$(RED)No lockfile found. Please run 'make install' first.$(NC)"; \
		exit 1; \
	fi

test: ## Run tests
	@echo "$(GREEN)Running tests...$(NC)"
	@if [ -f pnpm-lock.yaml ]; then \
		pnpm test; \
	elif [ -f package-lock.json ]; then \
		npm test; \
	else \
		echo "$(RED)No lockfile found. Please run 'make install' first.$(NC)"; \
		exit 1; \
	fi

lint: ## Run linting
	@echo "$(GREEN)Running linting...$(NC)"
	@if [ -f pnpm-lock.yaml ]; then \
		pnpm lint; \
	elif [ -f package-lock.json ]; then \
		npm run lint; \
	else \
		echo "$(RED)No lockfile found. Please run 'make install' first.$(NC)"; \
		exit 1; \
	fi

clean: ## Clean build artifacts and dependencies
	@echo "$(GREEN)Cleaning build artifacts...$(NC)"
	@rm -rf .next
	@rm -rf out
	@rm -rf build
	@rm -rf node_modules
	@rm -rf .turbo
	@rm -rf dist
	@echo "$(GREEN)Clean completed!$(NC)"

# Docker Commands
docker-build: ## Build Docker image
	@echo "$(GREEN)Building Docker image...$(NC)"
	@docker build -t $(DOCKER_IMAGE):$(DOCKER_TAG) .
	@echo "$(GREEN)Docker image built successfully!$(NC)"

docker-run: ## Run Docker container
	@echo "$(GREEN)Running Docker container...$(NC)"
	@docker run -p $(PORT):3000 --name $(PROJECT_NAME) $(DOCKER_IMAGE):$(DOCKER_TAG)

docker-dev: ## Run development with Docker
	@echo "$(GREEN)Starting development with Docker...$(NC)"
	@docker-compose --profile dev up --build

docker-prod: ## Run production with Docker
	@echo "$(GREEN)Starting production with Docker...$(NC)"
	@docker-compose --profile prod up --build

docker-nginx: ## Run with Nginx reverse proxy
	@echo "$(GREEN)Starting with Nginx reverse proxy...$(NC)"
	@docker-compose --profile nginx up --build

docker-clean: ## Clean Docker images and containers
	@echo "$(GREEN)Cleaning Docker resources...$(NC)"
	@docker-compose down --rmi all --volumes --remove-orphans
	@docker system prune -f
	@echo "$(GREEN)Docker cleanup completed!$(NC)"

# Deployment Commands
deploy: ## Deploy to production
	@echo "$(GREEN)Deploying to production...$(NC)"
	@echo "$(YELLOW)Building production image...$(NC)"
	@make docker-build
	@echo "$(YELLOW)Stopping existing containers...$(NC)"
	@docker-compose --profile prod down
	@echo "$(YELLOW)Starting production containers...$(NC)"
	@docker-compose --profile prod up -d
	@echo "$(GREEN)Deployment completed successfully!$(NC)"

deploy-staging: ## Deploy to staging
	@echo "$(GREEN)Deploying to staging...$(NC)"
	@echo "$(YELLOW)Building staging image...$(NC)"
	@docker build -t $(DOCKER_IMAGE):staging .
	@echo "$(YELLOW)Starting staging containers...$(NC)"
	@docker-compose --profile prod up -d
	@echo "$(GREEN)Staging deployment completed!$(NC)"

# Utility Commands
logs: ## Show application logs
	@echo "$(GREEN)Showing application logs...$(NC)"
	@docker-compose logs -f

status: ## Show application status
	@echo "$(GREEN)Application Status:$(NC)"
	@echo "$(YELLOW)================================$(NC)"
	@docker-compose ps
	@echo ""
	@echo "$(GREEN)Docker Images:$(NC)"
	@docker images | grep $(PROJECT_NAME) || echo "$(RED)No images found$(NC)"
	@echo ""
	@echo "$(GREEN)Running Containers:$(NC)"
	@docker ps | grep $(PROJECT_NAME) || echo "$(RED)No containers running$(NC)"

health: ## Check application health
	@echo "$(GREEN)Checking application health...$(NC)"
	@curl -f http://localhost:$(PORT)/api/health || echo "$(RED)Health check failed$(NC)"

# Development workflow
setup: install ## Complete setup for development
	@echo "$(GREEN)Setting up development environment...$(NC)"
	@echo "$(YELLOW)Creating .env.local file...$(NC)"
	@if [ ! -f .env.local ]; then \
		echo "NODE_ENV=development" > .env.local; \
		echo "NEXT_TELEMETRY_DISABLED=1" >> .env.local; \
		echo "$(GREEN).env.local created!$(NC)"; \
	fi
	@echo "$(GREEN)Development environment ready!$(NC)"

# Production workflow
prod-setup: ## Setup for production deployment
	@echo "$(GREEN)Setting up production environment...$(NC)"
	@echo "$(YELLOW)Building application...$(NC)"
	@make build
	@echo "$(YELLOW)Building Docker image...$(NC)"
	@make docker-build
	@echo "$(GREEN)Production setup completed!$(NC)"

# Quick commands
quick-dev: clean install dev ## Quick development setup
quick-prod: clean install build start ## Quick production setup
quick-docker: docker-clean docker-build docker-run ## Quick Docker setup

# Database commands (if needed)
db-setup: ## Setup database (placeholder)
	@echo "$(YELLOW)Database setup not implemented yet$(NC)"

db-migrate: ## Run database migrations (placeholder)
	@echo "$(YELLOW)Database migrations not implemented yet$(NC)"

# Backup commands
backup: ## Create backup (placeholder)
	@echo "$(YELLOW)Backup functionality not implemented yet$(NC)"

restore: ## Restore from backup (placeholder)
	@echo "$(YELLOW)Restore functionality not implemented yet$(NC)"
