# Docker Setup for FreshMarket

This document provides instructions for running the FreshMarket application using Docker.

## Prerequisites

- Docker Desktop installed and running
- Docker Compose (included with Docker Desktop)

## Quick Start

### Development Mode

```bash
# Start development server with hot reload
docker-compose --profile dev up --build

# Or run in background
docker-compose --profile dev up -d --build
```

The application will be available at `http://localhost:3000`

### Production Mode

```bash
# Build and run production version
docker-compose --profile prod up --build

# Or run in background
docker-compose --profile prod up -d --build
```

### Production with Nginx

```bash
# Run with Nginx reverse proxy for better performance
docker-compose --profile nginx up --build

# Or run in background
docker-compose --profile nginx up -d --build
```

The application will be available at `http://localhost:80`

## Docker Commands

### Build the Docker image

```bash
# Build the image
docker build -t freshmarket .

# Build with specific target (for development)
docker build --target deps -t freshmarket:dev .
```

### Run the container

```bash
# Run in development mode
docker run -p 3000:3000 -v $(pwd):/app -v /app/node_modules freshmarket:dev npm run dev

# Run in production mode
docker run -p 3000:3000 freshmarket npm start
```

## Environment Variables

Create a `.env.local` file in the root directory for environment-specific variables:

```env
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1
# Add your other environment variables here
```

## Docker Compose Profiles

The setup includes three profiles:

- **dev**: Development mode with hot reload and volume mounting
- **prod**: Production mode with optimized build
- **nginx**: Production mode with Nginx reverse proxy for better performance and security

## Nginx Configuration

The Nginx configuration includes:

- **Rate limiting**: API endpoints are rate-limited to prevent abuse
- **Security headers**: Added security headers for better protection
- **Gzip compression**: Enabled for better performance
- **Static file caching**: Optimized caching for static assets
- **Stricter rate limiting**: Auth endpoints have stricter rate limits

## Troubleshooting

### Common Issues

1. **Port already in use**:
   ```bash
   # Check what's using port 3000
   lsof -i :3000
   
   # Kill the process or use a different port
   docker-compose --profile dev up -p 3001:3000
   ```

2. **Permission issues on Linux/Mac**:
   ```bash
   # Fix ownership of node_modules
   sudo chown -R $USER:$USER node_modules
   ```

3. **Build cache issues**:
   ```bash
   # Clear Docker build cache
   docker builder prune -a
   
   # Rebuild without cache
   docker-compose --profile prod up --build --no-cache
   ```

### Logs

```bash
# View logs for all services
docker-compose logs

# View logs for specific service
docker-compose logs freshmarket-prod

# Follow logs in real-time
docker-compose logs -f freshmarket-prod
```

### Cleanup

```bash
# Stop and remove containers
docker-compose down

# Remove volumes and networks
docker-compose down -v

# Remove images
docker-compose down --rmi all
```

## Performance Optimization

### Multi-stage Build

The Dockerfile uses multi-stage builds to:
- Reduce final image size
- Separate build dependencies from runtime
- Optimize caching layers

### Production Optimizations

- Uses Alpine Linux for smaller image size
- Implements Next.js standalone output for better performance
- Includes proper user permissions for security
- Optimized layer caching for faster builds

## Security Features

- Non-root user execution
- Security headers via Nginx
- Rate limiting for API endpoints
- Input validation and sanitization
- Environment variable protection

## Monitoring

For production deployments, consider adding:

- Health checks
- Log aggregation
- Monitoring tools (Prometheus, Grafana)
- Error tracking (Sentry)

## Scaling

To scale the application:

```bash
# Scale the application
docker-compose --profile prod up --scale freshmarket-prod=3

# Use a load balancer for multiple instances
# Update nginx.conf to include multiple upstream servers
```

## Best Practices

1. **Always use specific image tags** in production
2. **Keep dependencies updated** regularly
3. **Use multi-stage builds** to reduce image size
4. **Implement health checks** for production
5. **Use secrets management** for sensitive data
6. **Monitor resource usage** and set limits
7. **Regular security updates** of base images
